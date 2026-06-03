// src/api/authApi.js

const fakeDelay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const FAKE_USERS = [
  { id: 1, email: 'user@test.com', password: '123456', name: 'Панькин Александр' },
  { id: 2, email: 'admin@test.com', password: 'admin123', name: 'Администратор' },
];

export const loginApi = async (email, password) => {
  await fakeDelay(500);

  const user = FAKE_USERS.find(
    (u) => u.email === email && u.password === password
  );

  if (user) {
    // Токен без btoa — просто JSON в строке, никакой кириллицы внутри
    const token = `token_${user.id}_${Date.now()}`;
    return {
      success: true,
      token,
      user: { id: user.id, email: user.email, name: user.name },
    };
  }

  throw new Error('Неверный email или пароль');
};
