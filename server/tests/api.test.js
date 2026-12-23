
require('dotenv').config();

process.env.NODE_ENV = 'test';

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const request = require('supertest');

const app = require('../src/app');
const connectDB = require('../src/config/db');

const User = require('../src/models/userModel');
const Project = require('../src/models/projectModel');
const Task = require('../src/models/taskModel');

// Unique test account for every test run.
const testUser = {
  username: 'TaskFlow Test User',
  email: `taskflow.test.${Date.now()}@example.com`,
  password: 'TestPassword@123'
};

let testUserId;
let projectId;
let taskId;

before(async () => {
  const uri = process.env.TEST_MONGODB_URI;

  if (!uri) {
    throw new Error('TEST_MONGODB_URI is required.');
  }

  const databaseName = new URL(uri).pathname.slice(1).split('/')[0];

  if (databaseName !== 'taskflow_test') {
    throw new Error(
      `Safety check failed. Expected taskflow_test, received ${databaseName}.`
    );
  }

  await connectDB();

  if (mongoose.connection.name !== 'taskflow_test') {
    throw new Error('Connected to an unexpected database.');
  }
});

after(async () => {
  // Clean up only records created by this test.
  if (testUserId) {
    await Task.deleteMany({ createdBy: testUserId });
    await Project.deleteMany({ owner: testUserId });
    await User.deleteOne({ _id: testUserId });
  }

  await mongoose.connection.close();
});

test('TaskFlow complete API integration flow', async () => {
  const agent = request.agent(app);

  // 1. Protected route should reject unauthenticated requests.
  const unauthorized = await request(app).get('/api/auth/me');

  assert.equal(unauthorized.status, 401);
  assert.equal(unauthorized.body.success, false);

  // 2. Register a new user.
  const registerResponse = await agent
    .post('/api/auth/register')
    .send(testUser);

  assert.equal(registerResponse.status, 201);
  assert.equal(registerResponse.body.success, true);

  testUserId = registerResponse.body.data.id;

  assert.ok(testUserId);

  // 3. Login.
  const loginResponse = await agent
    .post('/api/auth/login')
    .send({
      email: testUser.email,
      password: testUser.password
    });

  assert.equal(loginResponse.status, 200);
  assert.equal(loginResponse.body.success, true);

  // 4. Verify authenticated user.
  const meResponse = await agent.get('/api/auth/me');

  assert.equal(meResponse.status, 200);
  assert.equal(meResponse.body.data.email, testUser.email);

  // 5. Create a project.
  const projectResponse = await agent
    .post('/api/projects')
    .send({
      name: 'Automated Test Project',
      description: 'Project created by automated tests.',
      color: '#6366f1'
    });

  assert.equal(projectResponse.status, 201);
  assert.equal(projectResponse.body.success, true);

  projectId = projectResponse.body.data._id;

  assert.ok(projectId);

  // 6. Get all projects.
  const projectsResponse = await agent.get('/api/projects');

  assert.equal(projectsResponse.status, 200);
  assert.ok(
    projectsResponse.body.data.some(
      (project) => project._id === projectId
    )
  );

  // 7. Get one project.
  const singleProjectResponse = await agent.get(
    `/api/projects/${projectId}`
  );

  assert.equal(singleProjectResponse.status, 200);
  assert.equal(
    singleProjectResponse.body.data.name,
    'Automated Test Project'
  );

  // 8. Update project.
  const updateProjectResponse = await agent
    .patch(`/api/projects/${projectId}`)
    .send({
      name: 'Updated Automated Project'
    });

  assert.equal(updateProjectResponse.status, 200);
  assert.equal(
    updateProjectResponse.body.data.name,
    'Updated Automated Project'
  );

  // 9. Create a task.
  const taskResponse = await agent
    .post('/api/tasks')
    .send({
      title: 'Automated Test Task',
      description: 'Testing task creation.',
      projectId,
      priority: 'high',
      status: 'todo',
      deadline: '2026-12-30'
    });

  assert.equal(taskResponse.status, 201);
  assert.equal(taskResponse.body.success, true);

  taskId = taskResponse.body.data._id;

  assert.ok(taskId);

  // 10. Get all tasks.
  const tasksResponse = await agent.get('/api/tasks');

  assert.equal(tasksResponse.status, 200);
  assert.ok(
    tasksResponse.body.data.some(
      (task) => task._id === taskId
    )
  );

  // 11. Get one task.
  const singleTaskResponse = await agent.get(
    `/api/tasks/${taskId}`
  );

  assert.equal(singleTaskResponse.status, 200);
  assert.equal(
    singleTaskResponse.body.data.title,
    'Automated Test Task'
  );

  // 12. Update task.
  const updateTaskResponse = await agent
    .patch(`/api/tasks/${taskId}`)
    .send({
      status: 'in-progress',
      priority: 'medium'
    });

  assert.equal(updateTaskResponse.status, 200);
  assert.equal(updateTaskResponse.body.data.status, 'in-progress');
  assert.equal(updateTaskResponse.body.data.priority, 'medium');

  // 13. Delete task.
  const deleteTaskResponse = await agent.delete(
    `/api/tasks/${taskId}`
  );

  assert.equal(deleteTaskResponse.status, 200);
  taskId = null;

  // 14. Delete project.
  const deleteProjectResponse = await agent.delete(
    `/api/projects/${projectId}`
  );

  assert.equal(deleteProjectResponse.status, 200);
  projectId = null;

  // 15. Logout.
  const logoutResponse = await agent.post('/api/auth/logout');

  assert.equal(logoutResponse.status, 200);
  assert.equal(logoutResponse.body.success, true);

  // 16. Protected route should reject the logged-out session.
  const afterLogoutResponse = await agent.get('/api/auth/me');

  assert.equal(afterLogoutResponse.status, 401);
});
