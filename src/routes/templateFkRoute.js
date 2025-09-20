import controller from '../controllers/templateFkController';

export default (app) => {
  app.post('/template-fk/persist', controller.persist);
  app.post('/template-fk/persist/:id', controller.persist);
  app.post('/template-fk/destroy', controller.destroy);
  app.get('/template-fk', controller.get);
  app.get('/template-fk/:id', controller.get);
  app.post('/template-fk/login', controller.login);
  app.post('/template-fk/register', controller.register);
  app.post('/template-fk/update', controller.update);
};
