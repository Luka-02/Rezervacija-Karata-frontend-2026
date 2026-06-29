<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { MainService } from '@/services/main.service'
import { AuthService } from '@/services/auth.service'
import { useRouter } from 'vue-router'
import MainLayout from '@/components/MainLayout.vue'
import type { UserModel } from '@/models/user.model'
import { useLogout } from '@/hooks/logout.hook'
import { Alerts } from '@/alerts'

const router = useRouter()
const logout = useLogout()
const user = ref<UserModel>()

onMounted(async () => {
    try {
        const res = await MainService.useAxios('/user/self', 'get')
        user.value = res.data
    } catch (e) {
        console.error("Greška pri učitavanju profila:", e)
    }
})

function doLogout() {
    Alerts.showConfirm('Da li sigurno želite da se odjavite?', () => {
        logout()
    })
}
</script>

<template>
    <MainLayout>
        <div class="container mt-4" v-if="user">
            <div class="card mb-3">
                <div class="card-header text-center">
                    <h5 class="ms-2">User Profile</h5>
                </div>
                <div class="card-body">
                    <div class="row">
                        <div class="col-12 col-md-6">
                            <table class="table table-striped table-hover">
                                <tbody>
                                    <tr>
                                        <th scope="row">Ime:</th>
                                        <td>{{ user.ime }}</td>
                                    </tr>
                                    <tr>
                                        <th scope="row">Prezime:</th>
                                        <td>{{ user.prezime }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div class="col-12 col-md-6">
                            <table class="table table-striped table-hover">
                                <tbody>
                                    <tr>
                                        <th scope="row">Email:</th>
                                        <td>{{ user.email }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div class="card-footer d-flex justify-content-between">
                    <RouterLink class="btn btn-outline-primary" to="/">
                        <i class="fa-solid fa-angles-left"></i> Nazad na početnu
                    </RouterLink>
                    <RouterLink class="btn btn-outline-warning" to="/profile-izmena">
                        <i class="fa-solid fa-pen-to-square"></i> Izmenite Profil
                    </RouterLink>
                    <button class="btn btn-outline-danger" @click="doLogout()">
                        <i class="fa-solid fa-arrow-right-from-bracket fa-rotate-180"></i> Odjavi se
                    </button>
                </div>
            </div>
        </div>
    </MainLayout>
</template>