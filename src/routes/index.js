import templateFkRoute from './templateFkRoute';
import templateRoute from './templateRoute';
import usuarioRoute from './usuarioRoute';

function Routes(app) {
  usuarioRoute(app);
  templateRoute(app);
  templateFkRoute(app);
}

export default Routes;
