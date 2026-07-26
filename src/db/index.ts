import { Pool } from 'pg'

export const pool = new Pool({
    connectionString: "postgresql://neondb_owner:npg_zVEj4dhyOl8m@ep-divine-shadow-azluzdn7-pooler.c-3.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
})

export const initDB = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
            id SERIAL PRIMARY KEY,
            name VARCHAR(40),
            email VARCHAR(40) UNIQUE NOT NULL,
            password TEXT NOT NULL,
            role VARCHAR(20) DEFAULT 'contributor',
      
            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
      )
            `)
    
    console.log("Database Connected Successfully");
    } catch (error) {

    }
}
