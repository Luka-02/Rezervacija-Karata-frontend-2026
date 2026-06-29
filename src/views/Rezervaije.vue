<script lang="ts" setup>
import MainLayout from '@/components/MainLayout.vue';
import { ref, onMounted } from 'vue';
import type { RezervacijaModel } from '@/models/rezervacija.model';
import { MainService } from '@/services/main.service';
import { Alerts } from '@/alerts';
import { formatDate } from '@/utils';
import router from '@/router';

const rezervacije = ref<RezervacijaModel[]>([])
const loading = ref(true)

async function loadRezervacije() {
    loading.value = true
    try {
        const res = await MainService.useAxios('/rezervacija/my', 'get')
        rezervacije.value = res.data
    } catch (e) {
        Alerts.showError("Nije moguće učitati rezervacije.")
    } finally {
        loading.value = false
    }
}

const plati = (rezervacijaId: number) => {
    MainService.useAxios(`/rezervacija/${rezervacijaId}/pay`, 'put')
        .then(rsp => {
                Alerts.showConfirm('Da li ste želite da platite rezervaciju?', () => {
                    Alerts.showSuccess('Uspešno ste platili rezervaciju.', '', () => {
                        loadRezervacije()
                    })
                })
            })
        
}

const izmeni = (rezervacijaId: number) => {

    router.push(`/rezervacija-edit/${rezervacijaId}`)

}

const obrisi = (id: number) => {
    Alerts.showConfirm("Da li ste sigurni da želite da obrišete ovu rezervaciju?", async () => {
        try {
            await MainService.useAxios(`/rezervacija/delete/${id}`, 'delete')
            Alerts.showSuccess("Uspešno obrisano.", '',() => loadRezervacije())
        } catch (e) {
            Alerts.showError("Došlo je do greške pri brisanju.")
        }
    })
}

onMounted(() => {
    loadRezervacije()
})
</script>

<template>
    <MainLayout>
        <div class="container mt-4">
            <h3 class="naslov text-light my-4">
                <i class="fa-solid fa-calendar-days me-2"></i> Moje rezervacije
            </h3>

            <div class="card bg-dark border-secondary shadow">
                <table class="table table-dark table-hover align-middle mb-0">
                    <thead class="table-light text-dark">
                        <tr>
                            <th class="text-center"><i class="fa-solid fa-hashtag"></i></th>
                            <th class="text-center"><i class="fa-solid fa-film"></i> Predstava</th>
                            <th class="text-center"><i class="fa-solid fa-masks-theater"></i> Pozorište</th>
                            <th class="text-center"><i class="fa-solid fa-ticket"></i> Broj karata</th>
                            <th class="text-center"><i class="fa-solid fa-circle-notch me-1"></i> Status</th>
                            <th class="text-center"><i class="fa-solid fa-gear"></i> Akcije</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(rezervacija, index) in rezervacije" :key="rezervacija.rezervacijaId">
                            <td class="text-center">{{ index + 1 }}</td>
                            <td class="text-center">{{ rezervacija.predstava?.naziv || '-' }}</td>
                            <td class="text-center">{{ rezervacija.predstava?.pozoriste?.naziv || '-' }}</td>
                            <td class="me-2 text-center">{{ rezervacija.brojKarata }}</td>
                            <td class="text-center">
                                <span v-if="rezervacija.paidAt" class="badge bg-success-subtle text-success border border-success">
                                        <i class="fa-solid fa-check me-2"></i>Plaćeno
                                    </span>
                                    <span v-else class="badge bg-warning-subtle text-warning border border-warning">
                                        <i class="fa-solid fa-clock me-2"></i>Čeka se
                                    </span>
                            </td>
                            <td class="text-center">
                                <div v-if="!rezervacija.paidAt">
                                    <button class="btn btn-sm btn-outline-warning me-2" @click="izmeni(rezervacija.rezervacijaId)">
                                        <i class="fa-solid fa-pen-to-square"></i>
                                    </button>
                                    <button @click="plati(rezervacija.rezervacijaId)" class="btn btn-sm btn-outline-primary me-2">
                                        <i class="fa-solid fa-credit-card"></i>
                                    </button>
                                    <button @click="obrisi(rezervacija.rezervacijaId)" class="btn btn-sm btn-outline-danger">
                                        <i class="fa-solid fa-trash-can"></i>
                                    </button>
                                </div>
                                <div v-else>
                                    <i class="fa-solid fa-ban fa-rotate-90 text-danger fa-2x"></i>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div v-if="!loading && rezervacije.length === 0" class="text-center py-5 text-secondary">
                <p>Nema pronađenih rezervacija.</p>
            </div>
        </div>
    </MainLayout>
</template>

<style scoped>
.naslov{
    text-align: center;
}
</style>