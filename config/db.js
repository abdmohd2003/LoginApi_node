const {Pool} = require('pg');

const pool = new Pool({
    user : "test",
    password:"test",
    host:"localhost",
    port:5433,
    database:"login_api"
})

module.exports = pool;