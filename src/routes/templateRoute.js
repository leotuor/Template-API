import controller from '../controllers/templateController';

export default (app) => {
  app.post('/template/persist', controller.persist);
  app.post('/template/persist/:id', controller.persist);
  app.post('/template/destroy', controller.destroy);
  app.get('/template', controller.get);
  app.get('/template/:id', controller.get);
  app.post('/template/login', controller.login);
  app.post('/template/register', controller.register);
  app.post('/template/update', controller.update);
};
