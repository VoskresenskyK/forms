module.exports = {
  server: {
    command: 'node e2e/server.js', // Запуск вашего файла
    port: 9000, // Порт, который слушает сервер
    launchTimeout: 30000, // Ждем запуска 30 секунд
    debug: true,
  },
  launch: {
    headless: 'new',
    args: ['--no-sandbox'],
  },
};
