import accountRepository from "../repositories/account.repository.js";
import bcrypt from "bcrypt";

class AccountService {
    async createUser(data) {
        const newdata = { ...data };
        const user = await accountRepository.getUserByLogin(newdata.login);
        if (user) {
            const error = new Error(`User with login ${newdata.login} already exists`);
            error.status = 409;
            throw error;
        }
        newdata.password = await bcrypt.hash(data.password, 10);
        return accountRepository.createUser(newdata);
    }

    async authenticateUser(login, password) {
        const user = await accountRepository.getUserByLogin(login);
        if (!user) {
            const error = new Error(`Invalid login or password`);
            error.status = 401;
            throw error;
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            const error = new Error('Invalid login or password');
            error.status = 401;
            throw error;
        }
        return user;
    }

    async changePassword(login, password, data) {
        const user = await this.authenticateUser(login, password);
        const newPassword = await bcrypt.hash(data.password, 10);
        const updatedUser = await accountRepository.changePassword(login, newPassword);

        if (!updatedUser) {
            const error = new Error('User not found');
            error.status = 404;
            throw error;
        }

        return;
    }

    async updateUser(login, data) {
        const newdata = { ...data };
        const user = await accountRepository.getUserByLogin(login);
        if (!user) {
            const error = new Error(`User with login ${newdata.login} not found`);
            error.status = 404;
            throw error;
        }
        const firstName = newdata.firstName || user.firstName;
        const lastName = newdata.lastName || user.lastName;
        return accountRepository.updateUser(login, firstName, lastName);
    }

    async getUserByLogin(login) {
        const user = await accountRepository.getUserByLogin(login);
        if (!user) {
            const error = new Error(`User with login ${login} not found`);
            error.status = 404;
            throw error;
        }
        return user;
    }

    async deleteUser(login) {
        const user = await accountRepository.deleteUser(login);
        if (!user) {
            const error = new Error(`User with login ${login} not found`);
            error.status = 404;
            throw error;
        }
        return user;
    }

    async addRole(login, role) {
        const user = await accountRepository.addRole(login, role.toUpperCase().trim());
        if (!user) {
            const error = new Error(`User with login ${login} not found`);
            error.status = 404;
            throw error;
        }
        return user;
    }

    async deleteRole(login, role) {
        const user = await accountRepository.deleteRole(login, role.toUpperCase().trim());
        if (!user) {
            const error = new Error(`User with login ${login} not found`);
            error.status = 404;
            throw error;
        }
        delete user.firstName;
        delete user.lastName;
        return user;
    }
}

export default new AccountService();