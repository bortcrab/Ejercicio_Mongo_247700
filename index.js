import db from './config/db.js';
import UserDAO from './dao/userDAO.js';

(async function () {
    let dbs = new db();
    let userdao = new UserDAO();

    await dbs.conectar();

    let result = await userdao.crear({ username: 'pipucate', email: 'pipu@gmail.com' });
    console.log(result);
    await userdao.crear({ username: 'diego', email: 'diego@gmail.com' });
    await userdao.crear({ username: 'gizzard', email: 'gizzard@gmail.com' });

    await userdao.eliminar(result);

    const usuarios = await userdao.obtenerTodos();
    console.log(usuarios);

    await dbs.desconectar();
})();