import User from "../models/account.model.js";

class AccountRepository {
    async createUser(userData) {
        return User.create(userData)
    }

    async updateUser(login, firstName, lastName) {
        return User.findOneAndUpdate({login: new RegExp(`^${login}$`, 'i')}, { firstName: firstName, lastName: lastName}, { returnDocument: 'after' }).exec();
    }

    async changePassword(login, newPassword) {
        return User.findOneAndUpdate({login: new RegExp(`^${login}$`, 'i')}, { password: newPassword}, { returnDocument: 'after' }).exec();
    }

    async getUserByLogin(login) {
        return User.findOne({login: new RegExp(`^${login}$`, 'i')}).exec();
    }

    async deleteUser(login) {
        return User.findOneAndDelete({login: new RegExp(`^${login}$`, 'i')}).exec();
    }

    async addRole(login, role) {
        return User.findOneAndUpdate({login: new RegExp(`^${login}$`, 'i')}, { $addToSet: { roles: role } }, { returnDocument: 'after' }).exec();
    }

    async deleteRole(login, role) {
        return User.findOneAndUpdate({login: new RegExp(`^${login}$`, 'i')}, { $pull: { roles: role } }, { returnDocument: 'after' }).exec();
    }
}

export default new AccountRepository();