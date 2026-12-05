import 'dotenv/config';

const required = function(key, fallback = undefined){
    const value = process.env[key] ?? fallback;
    if(value === undefined){
        throw new Error(`missing required envirnoment variable: ${key}`)
    }
    return value
}

export const env = {
    isPublicDNS : process.env.FORCE_PUBLIC_DNS,
    isProduction : process.env.NODE_ENV === "production",
    port : parseInt(required("PORT") || 4000, 10),
    mongouri : required("MONGO_URI")
}