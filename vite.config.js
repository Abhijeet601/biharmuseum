import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({plugins:[react(),tailwindcss()],css:{postcss:{plugins:[]}},build:{rolldownOptions:{output:{codeSplitting:{groups:[{name:'motion',test:/node_modules[\\/]framer-motion/},{name:'charts',test:/node_modules[\\/]d3/}]}}}}});
