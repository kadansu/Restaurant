<script setup>
const orders = JSON.parse(localStorage.getItem("order"))    

</script>
<template>      
    <v-container align="center">   
        <v-row>     
            <v-col v-for="item in orders" :key="item" md="12" >
                <v-row> 
                    <v-col md="4"><v-card class = "pa-6 rounded-ig" justify="center"> 
                    <v-img :src=" item.menuItem.Image"  cover height="200" width="200"></v-img> 
                </v-card> 
            </v-col>
                     <v-col md="6"> 
                        <v-card class = "pa-6 rounded-ig" > 
                            <v-card-text> {{ item.menuItem.name}}</v-card-text>
                            <v-card-subtitle> {{ item.quantity}}</v-card-subtitle>
                            <v-card-title>Total {{ item.quantity*item.menuItem.price}}</v-card-title>
                            <v-card-actions>
                                <v-btn color="lime-accent-4" variant="elevated">remove</v-btn>
                            </v-card-actions>
                            
                        </v-card>
                     </v-col>
                </v-row> 

            </v-col>
        </v-row>
    </v-container>
</template>

