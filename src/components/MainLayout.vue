<script lang="ts" setup>
import { Alerts } from '@/alerts';
import { useLogout } from '@/hooks/logout.hook';
import type { UserModel } from '@/models/user.model';
import { AuthService } from '@/services/auth.service';
import { MainService } from '@/services/main.service';
import { onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';

const year = new Date().getFullYear()
const logout = useLogout()
const self = ref<UserModel>()

function doLogout() {
    Alerts.showConfirm('Da li sigurno želite da se odjavite?', () => {
        logout()
    })
}

onMounted(() => {
    if (AuthService.hasAuth()) {
        MainService.useAxios('/user/self')
            .then(rsp => self.value = rsp.data)
            .catch(() => logout())
    }
})
</script>

<template>
    <nav class="navbar navbar-expand-lg bg-body-tertiary mb-3">
        <div class="container-fluid">
            <RouterLink class="navbar-brand" to="/">
                <i class="fa-solid fa-ticket"></i> Rezervacija Karata
            </RouterLink>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false"
                aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                    <li class="nav-item">
                        <RouterLink class="nav-link" to="/" active-class="active">
                            <i class="fa-solid fa-house"></i> Početna
                        </RouterLink>
                    </li>
                    <li class="nav-item">
                        <RouterLink class="nav-link" to="/rezervacije" active-class="active">
                            <i class="fa-solid fa-house"></i> Rezervacije
                        </RouterLink>
                    </li>
                    <template v-if="AuthService.hasAuth()">
                        <li class="nav-item">
                            <button type="button" class="nav-link text-danger" @click="doLogout()">
                                <i class="fa-solid fa-arrow-right-from-bracket fa-rotate-180"></i> Odjavi se
                            </button>
                        </li>
                    </template>
                    <li v-else class="nav-item">
                        <RouterLink class="nav-link" to="/login" active-class="active">
                            <i class="fa-solid fa-arrow-right-to-bracket"></i> Prijava
                        </RouterLink>
                    </li>
                </ul>
                <RouterLink class="navbar-text" to="/profile" active-class="active" v-if="AuthService.hasAuth()">
                    <i class="fa-solid fa-user"></i> {{ self?.ime }} {{ self?.prezime }}
                </RouterLink>
            </div>
        </div>
    </nav>
    <slot></slot>
    <footer class="mt-3 text-center">
        &copy; {{ year }} - Univerzitet Singidunum
    </footer>
</template>

<style>
.navbar-text {
    text-decoration: none;
}
.navbar-text:hover {
    color: #0e86e7c0 !important;
}
</style>