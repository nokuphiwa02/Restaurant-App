
import { query } from "../config/database";
import bcrypt from "bcrypt";

// CREATE USER
export const createUser = async (
  name: string,
  surname: string,
  email: string,
  password: string,
  contact_number: string,
  address: string,
  role: "customer" | "admin" | "staff"
) => {
  const hashedPassword = await bcrypt.hash(password, 10);

  const result = await query(
    `INSERT INTO users
    (name, surname, email, password, contact_number, address, role)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING id, name, surname, email, contact_number, address, role`,
    [
      name,
      surname,
      email,
      hashedPassword,
      contact_number,
      address,
      role,
    ]
  );

  return result.rows[0];
};

// GET ALL USERS
export const findAllUsers = async () => {
  const result = await query(
    `SELECT id, name, surname, email, contact_number, address, role
     FROM users`
  );

  return result.rows;
};

// GET USER BY ID
export const findUserById = async (id: number) => {
  const result = await query(
    `SELECT id, name, surname, email, contact_number, address, role
     FROM users WHERE id = $1`,
    [id]
  );

  return result.rows[0] || null;
};

// GET USER BY EMAIL
// Password hash is needed here for login verification.
export const getUserByEmail = async (email: string) => {
  const result = await query(
    `SELECT * FROM users WHERE email = $1`,
    [email]
  );

  return result.rows[0] || null;
};

// UPDATE USER
type UpdateUserData = {
  name?: string;
  surname?: string;
  email?: string;
  contact_number?: string;
  address?: string;
};

export const updateUserById = async (
  id: number,
  appData: UpdateUserData
) => {
  const {
    name,
    surname,
    email,
    contact_number,
    address,
  } = appData;

  const { rows } = await query(
    `UPDATE users
     SET name = COALESCE($2, name),
         surname = COALESCE($3, surname),
         email = COALESCE($4, email),
         contact_number = COALESCE($5, contact_number),
         address = COALESCE($6, address)
     WHERE id = $1
     RETURNING id, name, surname, email, contact_number, address, role`,
    [
      id,
      name ?? null,
      surname ?? null,
      email ?? null,
      contact_number ?? null,
      address ?? null,
    ]
  );

  return rows[0] || null;
};

// DELETE USER
export const deleteUser = async (id: number) => {
  const result = await query(
    `DELETE FROM users
     WHERE id = $1
     RETURNING id, name, surname, email, contact_number, address, role`,
    [id]
  );

  return result.rows[0] || null;
};
