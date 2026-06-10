import { createServer } from "node:http";
import { createYoga, createSchema } from "graphql-yoga";
import { JSONFilePreset } from "lowdb/node";

import { typeDefs } from "./schema.js";
import { resolvers } from "./resolvers.js";

const db = await JSONFilePreset("db.json", {
  products: [],
});

const yoga = createYoga({
  schema: createSchema({
    typeDefs,
    resolvers,
  }),

  context: () => ({
    db,
  }),

  logging: true,
});

const server = createServer(yoga);

const PORT = process.env.PORT || 4000;

server.listen(PORT, () => {
  console.log(`🚀 GraphQL Server running on port ${PORT}`);
});
