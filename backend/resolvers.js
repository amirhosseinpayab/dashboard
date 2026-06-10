export const resolvers = {
  Query: {
    products: async (_, __, { db }) => {
      return db.data?.products ?? [];
    },
  },

  Mutation: {
    addProduct: async (_, args, { db }) => {
      const product = {
        id: Date.now().toString(),
        ...args,
      };

      db.data.products = db.data.products ?? [];
      db.data.products.push(product);

      await db.write();

      return product;
    },

    updateProduct: async (_, args, { db }) => {
      const products = db.data?.products ?? [];

      const index = products.findIndex(
        (p) => String(p.id) === String(args.id)
      );

      if (index === -1) {
        throw new Error("Product not found");
      }

      const updated = {
        ...products[index],
        ...args,
      };

      products[index] = updated;

      db.data.products = products;

      await db.write();

      return updated;
    },

    deleteProduct: async (_, { id }, { db }) => {
      db.data.products = (db.data.products ?? []).filter(
        (p) => String(p.id) !== String(id)
      );

      await db.write();

      return id;
    },
  },
};