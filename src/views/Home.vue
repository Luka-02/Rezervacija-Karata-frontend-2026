<script lang="ts" setup>
import MainLayout from '@/components/MainLayout.vue';
import { onMounted, ref } from 'vue';
import { MainService } from '@/services/main.service';
import type { PredstavaModel } from '@/models/perdstava.model';

const predstave = ref<PredstavaModel[]>([]);

onMounted(async () => {
    console.log("Home komponenta je montirana!");
    try {
        console.log("Pokušavam da pozovem API...");
        const rsp = await MainService.useAxios('/predstava');
        console.log("Stigao odgovor od servera:", rsp);
        predstave.value = rsp.data;
    } catch (error) {
        console.error("KRITIČNA GREŠKA U POZIVU API-JA:", error); 
    }
});
</script>

<template>
    <MainLayout>
        <div class="container mt-4">
            <div class="row row-cols-1 row-cols-md-3 g-4">
                <div v-for="predstava in predstave" :key="predstava.predstavaId" class="col">
                    <div class="card h-100">
                            <img :src="predstava.baner || 'https://via.placeholder.com/250'" 
                                 class="card-img-top" 
                                 :alt="predstava.naziv"
                                 style="height: 200px; object-fit: cover;">

                        <div class="card-body d-flex flex-column justify-content-between">
                            <div>
                                <h4 class="card-title mb-3">{{ predstava.naziv }}</h4>
                                <h6 class="card-subtitle mb-2 text-muted">
                                    {{ predstava.pozoriste?.naziv || "Nepoznato pozorište" }}
                                </h6>
                            </div>
                            
                            <div class="mt-auto">
                                <RouterLink :to="`/predstava/${predstava.predstavaId}`" 
                                            class="btn btn-outline-info w-100">
                                    <i class="fa-solid fa-up-right-from-square"></i>Vidi više
                                </RouterLink>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </MainLayout>
</template>

<style scoped>
.card-body {
    min-height: 150px;
}
</style>