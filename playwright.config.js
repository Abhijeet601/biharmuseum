import {defineConfig} from '@playwright/test';
export default defineConfig({testDir:'./tests',timeout:45000,use:{baseURL:process.env.MUSEUM_TEST_URL||'http://localhost:4173',headless:true,reducedMotion:'reduce'},workers:2,reporter:'list'});
