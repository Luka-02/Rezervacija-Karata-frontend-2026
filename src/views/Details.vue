<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { MainService } from '@/services/main.service';
import MainLayout from '@/components/MainLayout.vue';
import type { PredstavaModel } from '@/models/perdstava.model';
import { AuthService } from '@/services/auth.service';
import { Alerts } from '@/alerts';

const route = useRoute()
const router = useRouter()
const predstava = ref<PredstavaModel | null>(null)

onMounted(async () => {
    const predstavaId = route.params.predstavaId as string;
    
    if (!predstavaId) return;

    try {
        const rsp = await MainService.useAxios(`/predstava/${predstavaId}`)
        predstava.value = rsp.data
        document.title = predstava.value?.naziv || "Detalji predstave"
    } catch (error) {
    }
})

const rezervisi = () => {
    if (!predstava.value) return
    router.push({ 
        path: '/rezervacija-nova', 
        query: { 
            predstavaId: predstava.value.predstavaId 
        } 
    })
}

const upozorenje = () => {

    Alerts.showError('Morate biti ulogovani.')

}
</script>

<template>
    <MainLayout>
        <div class="container py-3" v-if="predstava">
            <div class="card mb-3 w-100">
                <div class="row g-0">
                    <div class="col-md-5">
                        <img :src="predstava.baner || 'https://via.placeholder.com/500x600'" 
                             class="img-fluid rounded-start baner" alt="baner">
                    </div>
                    <div class="col-md-7">
                        <div class="card-body p-4 sekcija-detalji">
                            <div class="d-flex justify-content-between align-items-start mb-2">
                                <div>
                                    <span class="badge text-bg-light mb-2">Ime predstave</span>
                                    <h2 class="card-title m-0">{{ predstava.naziv }}</h2>
                                </div>
                                <button v-if="AuthService.hasAuth()" class="btn btn-success btn-lg px-4" @click="rezervisi">Rezerviši</button>
                                <button v-else class="btn btn-warning btn-lg px-4" @click="upozorenje()">Rezerviši</button>
                            </div>

                            <hr class="linija">

                            <div class="mb-2">
                                <span class="badge text-bg-light mb-2">Pozorište</span>
                                <h2 class="card-text m-0">{{ predstava.pozoriste?.naziv || "Nepoznato pozorište" }}</h2>
                            </div>

                            <hr class="linija">

                            <div>
                                <span class="badge text-bg-light mb-2">O predstavi</span>
                                <p class="opis-tekst m-0">{{ predstava.opis || "Nema dostupnog opisa za ovu predstavu." }}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </MainLayout>
</template>

<style scoped>
.baner { 
    width: 100%; 
    height: 100%; 
    min-height: 450px; 
    object-fit: cover; 
    cursor: default; 
}
.linija { 
    border: none; 
    height: 1px; 
    background-color: #444; 
    margin: 1.5rem 0; 
}
.sekcija-detalji .badge { 
    font-size: 0.9rem; 
    padding: 0.5rem 0.8rem; 
}
.sekcija-detalji h2 { 
    font-size: 2rem; 
    font-weight: 600; 
}
.opis-tekst { 
    font-size: 1.2rem; 
    line-height: 1.6; 
    color: #ddd; 
    }
</style>