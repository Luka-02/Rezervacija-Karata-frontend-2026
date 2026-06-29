import axios, { AxiosError, type AxiosResponse } from "axios";
import { AuthService } from "./auth.service";

const client = axios.create({
    baseURL: 'http://localhost:3000/api',
    headers: {
        'Accept': 'application/json',
        'X-Name': 'RezervacijaKarata/v1.0'
    },
    validateStatus: (status) => {
        return status === 200 || status === 204
    }
})

type AxiosMethod = 'get' | 'post' | 'put' | 'delete'

export class MainService {
    static async login(email: string, password: string) {
        return await client.request({
            url: '/user/login',
            method: 'post',
            data: {
                email, password
            }
        })
    }

    static async signup(ime: string, prezime: string, email: string, password: string) {
        return await client.request({
            url: '/user/signup',
            method: 'post',
            data: {
                ime: ime,
                prezime: prezime,
                email: email,
                password: password
            }
        })
    }

    static async useAxios(url: string, method: AxiosMethod = 'get', body: object = {}) {
        let rsp: AxiosResponse;

        try {
            const headers: any = { 'Accept': 'application/json' };

            if (AuthService.hasAuth()) {
                headers['Authorization'] = `Bearer ${AuthService.getAccessToken()}`;
            }

            rsp = await client.request({
                url: url,
                method: method,
                headers: headers,
                data: body
            }) as AxiosResponse;
        } catch (e: any) {
            rsp = (e as AxiosError).response as AxiosResponse;
        }

        if (!rsp) {
            throw new Error('CONNECTION_ISSUES');
        }

        if (rsp.status == 403) {
            try {
                const tokenReq = await client.request({
                    url: '/user/refresh',
                    method: 'post',
                    headers: {
                        'Accept': 'application/json',
                        'Authorization': `Bearer ${AuthService.getRefreshToken()}`
                    }
                })

                AuthService.saveAuth(tokenReq.data)

                rsp = await client.request({
                    url: url,
                    method: method,
                    headers: {
                        'Accept': 'application/json',
                        'Authorization': `Bearer ${AuthService.getAccessToken()}`
                    },
                    data: body
                })
            } catch (e) {
                throw new Error('REFRESH_FAILED')
            }
        }

        if (rsp.status == 404) {
            throw new Error('NOT_FOUND')
        }

        if (rsp.status != 200 && rsp.status != 204) {
            throw new Error('BAD_REQUEST')
        }

        return rsp
    }
}