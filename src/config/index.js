module.exports = {
    ServerConfig: require('./server-config'),
    Logger: require('./logger-config'),
    dbConnect: require('./dbConnection').dbConnect,
    sequelize: require('./dbConnection').sequelize
}