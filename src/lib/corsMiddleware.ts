// File: lib/corsMiddleware.ts

import Cors from 'cors';
import type { NextApiRequest, NextApiResponse } from 'next';

// Initialize the cors middleware
const cors = Cors({
  methods: ['GET', 'POST', 'HEAD', 'OPTIONS'], // Specify the allowed methods
  origin: '*', // Set to '*' to allow all origins or specify allowed origins
});

// Helper function to initialize CORS middleware
function runMiddleware(req: NextApiRequest, res: NextApiResponse, fn: any) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result: any) => {
      if (result instanceof Error) {
        return reject(result);
      }
      return resolve(result);
    });
  });
}

export async function allowCors(req: NextApiRequest, res: NextApiResponse) {
  await runMiddleware(req, res, cors);
}
