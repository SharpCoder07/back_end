import { ApolloServer } from "@apollo/server";
import  { Application } from "express";
import bodyParser from "body-parser";
import { expressMiddleware } from "@apollo/server/express4";
import jwt from "jsonwebtoken";
import { resolvers, typeDefs } from ".";
import cors from "cors";
import { GraphQLError } from "graphql";

export async function startGraphQLServer(app: Application) {
    const server = new ApolloServer({
        typeDefs: typeDefs,
        resolvers: resolvers
    });

    await server.start();
    app.use(
        '/api/v1/graphql', 
        cors({ origin: true, credentials: true }),
        bodyParser.json(),
        expressMiddleware(server, {
            context: async ({ req, res }) => {
                const token = req.headers.authorization?.replace('Bearer ', '');
                let user = null;
                if (!token) {
                    throw new GraphQLError("Authentication required", {
                        extensions: { code: "UNAUTHENTICATED" },
                    });
                }                
                try {
                    user = jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET_KEY as string);
                    return {
                        req,
                        res,
                        user,
                        ipAddress: req.ip ?? 'Unknown',
                        userAgent: req.headers['user-agent'] ?? 'Unknown',
                    };
                } catch {
                    user = null;
                    throw new GraphQLError("Invalid or expired token", {
                        extensions: { code: "UNAUTHENTICATED" },
                    });
             }

            },
        })
    );
}