import type { JwtPayload } from "jsonwebtoken";
import { pool } from "../../db";
import type { issueType } from "./issue.interface";




const issueInsert = (payload: issueType, user: JwtPayload) => {

    const { title, description, type } = payload;
    return pool.query(`INSERT INTO issues (title, description, type, reporter_id) VALUES ($1, $2, $3, $4) RETURNING *`, [title, description, type, user.id]);


}

const getAllIssue = async () => {
    const result = await pool.query(`SELECT * FROM issues`);
    const issues = await Promise.all(
        result.rows.map(async (issue: any) => {

            const reporterResult = await pool.query(
                `SELECT id, name,  role FROM users WHERE id = $1`,
                [issue.reporter_id]
            );

            return {
                id: issue.id,
                title: issue.title,
                description: issue.description,
                type: issue.type,
                status: issue.status,
                reporter: reporterResult.rows[0] || null,

                created_at: issue.created_at,
                updated_at: issue.updated_at
            };
        })
    );
    return issues;
}

const updete = async (prams: any, payload: issueType, user: JwtPayload) => {
    const { title, description, type, status } = payload;
    const result = await pool.query(`SELECT * FROM issues WHERE id = $1`, [prams]);
    const status1 = result.rows[0].status;
    let data;

    if (user.role === 'contributor' && user.id === result.rows[0].reporter_id && status1 === 'open') {
        data = await pool.query(`UPDATE issues SET title = COALESCE($1, title), description = COALESCE($2, description), type = COALESCE($3, type)  WHERE id = $4 RETURNING *`, [title, description, type, prams]);
    }
    else if (user.role === 'maintainer') {

        data = await pool.query(`UPDATE issues SET title = COALESCE($1, title), description = COALESCE($2, description), type = COALESCE($3, type), status = COALESCE($4, status)  WHERE id = $5 RETURNING *`, [title, description, type, status, prams]);

    } else {
        throw new Error('You are not authorized to update this issue.');
    }

    return data

}

const getIssueById = async (id: any) => {
    const result = await pool.query(`SELECT * FROM issues WHERE id = $1`, [id]);
    return result;
}
const deletebyId = async (id: any) => {
    const result = await pool.query(`DELETE FROM issues WHERE id = $1`, [id]);
    return result
}
const issueService = {
    issueInsert,
    getAllIssue,
    updete,
    getIssueById,
    deletebyId
}

export default issueService