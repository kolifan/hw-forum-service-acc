import accountService from "../services/account.service.js";

class AccountController {
    async createUser(req, res, next) {
        try {
            const user = await accountService.createUser(req.body);
            return res.status(201).json(user);
        } catch (e) {
            return next(e);
        }
    }

    async updateUser(req, res, next) {
        try {
            const user = await accountService.updateUser(req.params.login, req.body);
            return res.status(200).json(user);
        } catch (e) {
            return next(e);
        }
    }

    async getUserByLogin(req, res, next) {
        try {
            const user = await accountService.getUserByLogin(req.params.login);
            return res.json(user);
        } catch (e) {
            return next(e);
        }
    }

    async deleteUser(req, res, next) {
        try {
            const user = await accountService.deleteUser(req.params.login);
            return res.json(user);
        } catch (e) {
            return next(e);
        }
    }

    async addRole(req, res, next) {
        try {
            const user = await accountService.addRole(req.params.login, req.params.role);
            return res.json(user);
        } catch (e) {
            return next(e);
        }
    }

    async deleteRole(req, res, next) {
        try {
            const user = await accountService.deleteRole(req.params.login, req.params.role);
            return res.json(user.toJSON({ hidePersonal: true }));
        } catch (e) {
            return next(e);
        }
    }
}

export default new AccountController();