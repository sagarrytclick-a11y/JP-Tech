import mongoose, { type Connection } from 'mongoose';
import { cache } from 'react';
import BlogSchema from '@/models/Blog';
import CareerApplicationSchema from '@/models/CareerApplication';
import EnquirySchema from '@/models/Enquiry';

const MONGODB_URI =
  process.env.MONGODB_URI?.trim() || 'mongodb://127.0.0.1:27017/jptechnologies';

const CONNECTION_OPTIONS = {
  // Fail fast instead of letting requests hang when the database is down.
  serverSelectionTimeoutMS: 10000,
  connectTimeoutMS: 10000,
  bufferCommands: false,
} as const;

/**
 * Cloudflare Workers cannot share a socket between requests ("Cannot perform
 * I/O on behalf of a different request"), so the connection is created inside
 * the request context instead of being cached in a module-level singleton.
 *
 * `cache()` dedupes the connection for the duration of a single request and
 * falls back to a fresh connection when called outside a request (build time).
 */
export const connectDB = cache(async (): Promise<Connection> => {
  const connection = mongoose.createConnection(MONGODB_URI, CONNECTION_OPTIONS);

  try {
    await connection.asPromise();
  } catch (error) {
    await connection.destroy().catch(() => undefined);
    throw error;
  }

  return connection;
});

export async function getEnquiryModel() {
  const connection = await connectDB();
  return connection.models.Enquiry ?? connection.model('Enquiry', EnquirySchema);
}

export async function getBlogModel() {
  const connection = await connectDB();
  return connection.models.Blog ?? connection.model('Blog', BlogSchema);
}

export async function getCareerApplicationModel() {
  const connection = await connectDB();
  return (
    connection.models.CareerApplication ??
    connection.model('CareerApplication', CareerApplicationSchema)
  );
}
