import mongoose, { type Connection } from 'mongoose';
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
 * Vercel keeps a serverless function instance warm between invocations, so the
 * connection is cached on `globalThis` (survives hot reloads in dev and module
 * re-evaluation) instead of being reopened on every request.
 *
 * The promise is cached too, so concurrent requests on a cold instance share a
 * single connection attempt.
 */
type MongooseCache = {
  connection?: Connection;
  promise?: Promise<Connection>;
};

const globalWithMongoose = globalThis as typeof globalThis & {
  _mongooseCache?: MongooseCache;
};

const cache = (globalWithMongoose._mongooseCache ??= {});

export async function connectDB(): Promise<Connection> {
  if (cache.connection?.readyState === 1) return cache.connection;

  if (!cache.promise) {
    const connection = mongoose.createConnection(MONGODB_URI, CONNECTION_OPTIONS);
    cache.promise = connection
      .asPromise()
      .then(() => {
        cache.connection = connection;
        return connection;
      })
      .catch(async (error: unknown) => {
        cache.promise = undefined;
        await connection.destroy().catch(() => undefined);
        throw error;
      });
  }

  return cache.promise;
}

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
