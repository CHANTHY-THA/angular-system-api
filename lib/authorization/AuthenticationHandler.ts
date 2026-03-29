import { JWTUtil } from "./JWTGenerator";
import { getCustomRepository } from "typeorm";
import { UserRepository } from "../orm/repository/user.repository";
import * as jwt_decode from "jwt-decode";
import { User } from "../orm/entity/user";
import { Status } from "../controller/base.controller";
import { ResponseBody } from "../orm/repository/responseBody";
// import { CryptoHelper } from "../helper/crypto.helper";
import { TokenRepository } from "../orm/repository/token.repository";
// const bcrypt = require("bcrypt");
const bcrypt = require("bcryptjs");
// import * as clientStore from '../helper/auth_store';
import { Token } from "../orm/entity/token.entity";

const clients = [
    {
        client_id: "CK9999",
        key: "99596168-f64f-489a-8679-c02eaf7b3d49",
    },
];

/**
 * @author <auth>RINA </auth>
 */
export class AuthenticationHandler {
    async token(req, res) {
        let response: ResponseBody<any> = new ResponseBody();
        var client_id = req.headers.client_id;
        var key = req.headers.key;
        let status: boolean = false;
        let tokenData = "";
        if (client_id != null && key != null) {
            let cStore = clients;
            for (let cl of cStore) {
                if (cl.client_id == client_id && cl.key == key) {
                    status = true;
                    break;
                }
            }
        }

        if (status == true) {
            status = false; // reset status
            let userRepo = getCustomRepository(UserRepository);
            let username = req.body.username;
            let password = req.body.password;
            // let password = CryptoHelper.decrypt_req(req.body.password);
            let userRes = await userRepo.findUser(username, password);
            // console.log("userRes", userRes);
            let foundUser = userRes.body[0] as User;
            // CryptoHelper.decrypt_db(user.password)

            // check if not found user or incorrect password
            if (!foundUser || (!bcrypt.compareSync(password, foundUser.password) && foundUser.password != password)) {
                return res
                    .status(400)
                    .send({ message: "Username and password required" });
            }

            // add more condition
            let jwtUtil = new JWTUtil();
            tokenData = jwtUtil.creatToken(
                43200,
                "" + foundUser.ID,
                "" + foundUser.group.group
            );
            let decode = jwt_decode(tokenData);
            // save token
            let tokenModel = new Token();
            tokenModel.jti = decode.jti;
            tokenModel.expirationDate = "" + decode.exp;
            tokenModel.userId = "" + foundUser.ID;
            tokenModel.token = tokenData;

            let tokenRepo = getCustomRepository(TokenRepository);
            let tokenRes = await tokenRepo.saveToken(tokenModel);
            console.log("tokenRes", tokenRes);

            res.status(200);
            response.body = [
                {
                    type: "bearer",
                    access_token: tokenData,
                },
            ];
            response.status = Status.success;
            res.json(response);

            // return res.status(200).send({
            //     statusCode: 200,
            //     result: response,
            //     message: "Login successful",
            // });
        }
    }

    // check header
    async checkHeader(headers: any): Promise<any> {
        return new Promise((resolve) => {
            try {
                return resolve(status);
            } catch (err) {
                console.log("error ");
                console.log(err);
                resolve(status);
            }
        });
    }
}
