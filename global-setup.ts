import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';

export default async () => {
    //Load the base .env first
    dotenv.config({ path: 'env/.env' });
    //Read ENV from process (CLI wins, fallback to .env)
    const env = process.env.ENV || 'qa';
    //Load the correct .env.<env>
    const envPath = `env/.env.${env}`;
    if (fs.existsSync(envPath))
    {
    dotenv.config({ path: envPath, override: true });
    console.log(`[ENV] Loaded environment: ${env}`);
    } else {
    console.warn(`[ENV] Warning: Environment file not found for '${env}'`);
    }
    //Load secrets (always override)
    dotenv.config({
    path: `env/.env.secret`,
    override: true,
    });
   }
//_________________________________________________________________________________________________