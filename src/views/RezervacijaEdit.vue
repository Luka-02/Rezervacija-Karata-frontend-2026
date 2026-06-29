<script lang="ts" setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { MainService } from '@/services/main.service'
import { Alerts } from '@/alerts'
import MainLayout from '@/components/MainLayout.vue'
import type { RezervacijaModel } from '@/models/rezervacija.model'

const router = useRouter()
const route = useRoute()

const rezervacija = ref<RezervacijaModel>()

const rezervacijaId = Number(route.params.rezervacijaId)

const brojKarata = ref<number>(1)

onMounted(async () => {
    try {
        const res = await MainService.useAxios(`rezervacija/my/${rezervacijaId}`)
        rezervacija.value = res.data
    } catch (e) {
        Alerts.showError("Greška pri učitavanju podataka.")
    }

    brojKarata.value = rezervacija.value!.brojKarata

})

const updateRezervacija = async () => {
    try {
        await MainService.useAxios(`/rezervacija/update/${rezervacijaId}`, 'put', {
            predstavaId: rezervacijaId,
            brojKarata: brojKarata.value
        })
        Alerts.showSuccess("Rezervacija uspešno ažurirana!", '', () => 
            router.push('/rezervacije')
        )
    } catch (e) {
        Alerts.showError("Neuspešno ažuriranje rezervacije.")
    }
}

const odustani = () => {
    Alerts.showConfirm('Da li ste sigurni da želite da odustanete?', () => {
        router.push('/rezervacije')
    })
}
</script>

<template>
    <MainLayout>
        <div class="container mt-4">
            <div class="card mx-auto bg-dark border-secondary" style="max-width: 720px">
                <div class="card-header">
                    <h3 class="my-2 text-center text-light">
                        <i class="fa-solid fa-ticket text-secondary"></i> Izmena rezervacije
                    </h3>
                </div>
                <div class="card-body">
                    <div class="mb-3">
                        <label class="form-label text-light">Predstava</label>
                        <input type="text" class="form-control" disabled :value="rezervacija?.predstava.naziv">
                    </div>

                    <div class="mb-3">
                        <label class="form-label text-light">Pozorište</label>
                        <input type="text" class="form-control" disabled :value="rezervacija?.predstava.pozoriste.naziv">
                    </div>

                    <div class="mb-3">
                        <label class="form-label text-light">Broj karata</label>
                        <input type="number" class="form-control" min="1" v-model="brojKarata" />
                    </div>
                </div>
                <div class="card-footer">
                    <div class="my-2 d-flex justify-content-between align-items-center">
                        <button type="submit" class="btn btn-success" @click="updateRezervacija">
                            Izmeni rezervaciju
                        </button>
                        <button type="button" class="btn btn-secondary" @click="odustani">
                            Odustani
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </MainLayout>
</template>