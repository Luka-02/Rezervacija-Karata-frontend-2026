<script setup lang="ts">
import { Alerts } from '@/alerts';
import MainLayout from '@/components/MainLayout.vue';
import { MainService } from '@/services/main.service';
import { ref } from 'vue';
import { useRouter } from 'vue-router';
 
const ime = ref<string>();
const prezime = ref<string>();
const email = ref<string>();
const password = ref<string>();
const repeat = ref<string>();
const router = useRouter();
 
async function doSigup() {
    if (ime.value == undefined || ime.value == '') {
        Alerts.showError('Polje ne sme biti prazno!')
        return
    }
    if (prezime.value == undefined || prezime.value == '') {
        Alerts.showError('Polje ne sme biti prazno!')
        return
    }
    if (email.value == undefined || email.value == '') {
        Alerts.showError('Polje ne sme biti prazno!')
        return
    }
    if (password.value == undefined || password.value == '') {
        Alerts.showError('Polje ne sme biti prazno!')
        return
    }
    if (repeat.value == undefined || repeat.value == '') {
        Alerts.showError('Polje ne sme biti prazno!')
        return
    }
    if (repeat.value != password.value) {
        Alerts.showError('Polje ne sme biti prazno!')
        return
    }
 
    try {
        MainService.signup(ime.value,prezime.value, email.value, password.value)
            .then(rsp => {
                Alerts.showSuccess('Registracija uspešna!', 'Prebacujemo vas na login.', () => {
                    router.push('/login')
                })
            })
        
        
    } catch (e) {
 
    }
}
</script>
 
<template>
    <MainLayout>
        <div class="card auth-card">
            <div class="card-header">
                <h3 class="naslov"> Registracija </h3>
            </div>
            <div class="card-body">
                <div class="mb-3">
                    <label for="ime" class="form-label">Ime</label>
                    <input type="text" class="form-control" id="ime" aria-describedby="help" v-model="ime">
                </div>
                <div class="mb-3">
                    <label for="prezime" class="form-label">Prezime</label>
                    <input type="text" class="form-control" id="prezime" aria-describedby="help" v-model="prezime">
                </div>
                <div class="mb-3">
                    <label for="email" class="form-label">Email adresa</label>
                    <input type="email" class="form-control" id="email" aria-describedby="help" v-model="email">
                </div>
                <div class="mb-3">
                    <label for="password" class="form-label">Lozinka</label>
                    <input type="password" class="form-control" id="password" v-model="password">
                </div>
                <div class="mb-3">
                    <label for="repeat" class="form-label">Ponovite lozinku</label>
                    <input type="password" class="form-control" id="repeat" v-model="repeat">
                </div>
            </div>
            <div class="card-footer card-footer d-flex justify-content-between align-items-center">
                <button type="submit" class="btn btn-primary" @click="doSigup"><i class="fa-solid fa-user-plus me-2"></i>Registruj se</button>
                <RouterLink class="login signup small text-light" to="/login">Imate nalog? Prijavite se.</RouterLink>
            </div>
        </div>
    </MainLayout>
</template>

<style scoped>
.naslov{
    text-align: center;
}
.login:hover{
    color: #0e86e7c0 !important;
}
.auth-card {
    max-width: 550px;
    margin-left: auto;
    margin-right: auto;
}
</style>