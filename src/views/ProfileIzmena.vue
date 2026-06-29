<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { MainService } from '@/services/main.service'
import { useRouter } from 'vue-router'
import MainLayout from '@/components/MainLayout.vue'
import { Alerts } from '@/alerts'

const router = useRouter()

const user = ref({
    ime: '',
    prezime: '',
    email: '',
    telefon: ''
})

const formaUpdatePassword = ref(false)

const passwordForm = ref({
    currentPassword: '',
    newPassword: '',
    repeat: ''
})

onMounted(async () => {
    try {
        const res = await MainService.useAxios('/user/self', 'get')
        user.value = res.data
    } catch (e) {
        Alerts.showError("Greška pri učitavanju profila.")
    }
})

const onProfileUpdate = async () => {
    try {
        await MainService.useAxios('/user/update', 'put', user.value)
        Alerts.showSuccess("Profil uspešno ažuriran.", '', () => {
            router.push('/profile')
        })
    } catch (e) {
        Alerts.showError("Greška pri čuvanju izmena.")
    }
}

const onPasswordUpdate = async () => {
    if (passwordForm.value.newPassword !== passwordForm.value.repeat) {
        Alerts.showError("Šifre se ne poklapaju!")
        return
    }

    const payload = {
        currentPassword: passwordForm.value.currentPassword,
        newPassword: passwordForm.value.newPassword
    }

    try {
        await MainService.useAxios('/user/update-password', 'put', payload)
        Alerts.showSuccess("Šifra uspešno promenjena.", '', () => {
            formaUpdatePassword.value = false

            passwordForm.value = { 
                currentPassword: '', 
                newPassword: '', 
                repeat: '' }
                
            router.push('/profile')
        })
    } catch (e) {
        Alerts.showError("Greška pri promeni šifre.")
    }
}
const odustani = () => {
    Alerts.showConfirm('Da li ste sigurni da želite da odustanete?', () => {
        router.push('/profile')
    })
}

const odustaniPassword = () => {
    Alerts.showConfirm('Da li ste sigurni da želite da odustanete?', () => {
        formaUpdatePassword.value = false
    })
}
</script>

<template>
    <MainLayout>
        <div class="container mt-4">
            <div class="row">
                <div class="col-12 col-md-8">
                    <div class="card">
                        <div class="card-header">
                            <h5>Izmena profila</h5>
                        </div>
                        <div class="card-body">
                            <div class="mb-3">
                                <label class="form-label">Ime</label>
                                <input type="text" class="form-control" v-model="user.ime" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Prezime</label>
                                <input type="text" class="form-control" v-model="user.prezime" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Email</label>
                                <input type="text" class="form-control" v-model="user.email" required>
                            </div>
                        </div>
                        <div class="card-footer d-flex gap-2">
                            <button type="submit" class="btn btn-primary" @click="onProfileUpdate"><i
                                    class="fa-solid fa-floppy-disk"></i> Sačuvaj</button>
                            <button type="button" class="btn btn-danger" @click="odustani"><i
                                    class="fa-solid fa-xmark"></i> Odustani</button>
                            <button type="button" class="btn btn-secondary" @click="formaUpdatePassword = true">
                                <i class="fa-solid fa-key"></i> Promeni Šifru
                            </button>
                        </div>
                    </div>
                </div>

                <div class="col-12 col-md-4" v-if="formaUpdatePassword">
                    <div class="card">
                        <div class="card-header">
                            <h5>Reset Password</h5>
                        </div>
                        <div class="card-body">
                            <div class="mb-3">
                                <label class="form-label">Trenutna šifra</label>
                                <input type="password" class="form-control" v-model="passwordForm.currentPassword"
                                    required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Nova šifra</label>
                                <input type="password" class="form-control" v-model="passwordForm.newPassword" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Ponovite šifru</label>
                                <input type="password" class="form-control" v-model="passwordForm.repeat" required>
                            </div>
                        </div>
                        <div class="card-footer d-flex gap-2">
                            <button type="submit" class="btn btn-primary" @click="onPasswordUpdate">Sačuvaj
                                šifru</button>
                            <button type="button" class="btn btn-danger" @click="odustaniPassword">Odustani</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </MainLayout>
</template>