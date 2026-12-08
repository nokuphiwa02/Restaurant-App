import { query } from "../config/database";
import { AuthUser } from "../types/auth";

export const createUser = async (
    name: string,
    surname: string,
    email: string,
    password: string,
    contact: number,
    address: string,
    role: "customer" | "admin" | "staff"
) => {
    const result = await query(
        `INSERT INTO users 
        (name, surname, email, password, contact, address, role) 
        VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING *`,
        [name, surname, email, password, contact, address, role]
    );
    return result.rows[0];
};

export const findAllUsers = async () => {
    const result = await query(`SELECT * FROM users`);
    return result.rows;
};

export const findUserById = async (id: number) => {
    const result = await query(`SELECT * FROM users WHERE id = $1`, [id]);
    return result.rows[0];
}

export const getUserByEmail = async (email: string) => {
    const result = await query(
        `SELECT * FROM users WHERE email = $1`, 
        [email]);
    return result.rows[0];
};

export const updateUserById = async (
    id: number,
   appData: AuthUser
): Promise<AuthUser | null> => {
    const { name, surname, email, password, contact, address, role } = appData;
    
    const { rows } = await query(
        `UPDATE users 
        SET name =COALESCE($2, name), 
        surname =COALESCE($3, surname),
         email =COALESCE($4, email), 
         password =COALESCE($5, password), 
         contact =COALESCE($6, contact), 
         address =COALESCE($7, address),
         role =COALESCE($8, role) 
         WHERE id = $1 RETURNING *`,
        [id, name, surname, email, password, contact, address, role, id]
    );
    return rows[0] || null;
};

export const deleteUser = async (id: string) => {
    const result = await query(
        `DELETE FROM users WHERE id = $1 RETURNING *`, 
        [id]);
    return result.rows[0] || null;
}