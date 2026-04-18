const pool = require("../config/db");
const queries = require("../queries/users");

exports.createUser = async (data) => {
  const result = await pool.query(queries.CREATE_USER, data);
  return result.rows[0];
};

exports.getUserByEmail = async (email) => {
  const result = await pool.query(queries.GET_USER_BY_EMAIL, [email]);
  return result.rows[0];
};