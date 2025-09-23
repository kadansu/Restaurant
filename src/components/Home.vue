<script setup>

</script>
<template> 
<!-- carousel-->    
<v-container >  
    <v-row> 
    <v-carousel>    
        
        <v-carousel-item src="/images/alex-lvrs-HDjExSGuWUw-unsplash.jpg"></v-carousel-item>
        <v-carousel-item src="/images/BL.jpg"></v-carousel-item>
        <v-carousel-item src="/images/alexander-startsev-ndNw_6QGR_c-unsplash.jpg"></v-carousel-item>
        <v-carousel-item src="/images/amirali-mirhashemian-sc5sTPMrVfk-unsplash.jpg"></v-carousel-item>
        <v-carousel-item src="/images/calum-lewis-vA1L1jRTM70-unsplash.jpg"></v-carousel-item>
        <v-carousel-item src="/images/clarissa-carbungco-uy9DJw9e_vs-unsplash.jpg"></v-carousel-item>
        <v-carousel-item src="/images/elevate-snnhGYNqm44-unsplash.jpg"></v-carousel-item>
        <v-carousel-item src="/images/mae-mu-kbch-i63YTg-unsplash.jpg"></v-carousel-item>


    </v-carousel> 
         
    </v-row> 
</v-container>
<!-- about -->
<v-container >  
    <v-row>  
        <v-card>    
            <v-card-title class="text-h2 text-center">Welcome to Mamapima</v-card-title>
            <p class="text-h4 text-center"><v-card-title class="text-h2 text-center">AboutUs</v-card-title>

At Mamapima, food is more than just a meal — it’s an experience. We are a modern restaurant that blends fresh ingredients, bold flavors, and a warm atmosphere to create the perfect dining destination.

Our name, Mamapima, carries the spirit of home, care, and precision. Just like a loving mama who measures every ingredient with heart, we make sure every dish served is crafted with balance, taste, and passion.

From local favorites reimagined with a modern twist to international cuisines made with a Kenyan touch, we serve meals that celebrate tradition while embracing innovation. Whether you’re here for a quick bite, a family gathering, or a night out with friends, Mamapima is the place where flavor meets comfort.
</p>
<p class="text-h4 text-center">
    <v-card-title class="text-h2 text-center">Our Promise:</v-card-title>


Fresh and carefully sourced ingredients

A menu that blends modern creativity with authentic taste

A cozy and welcoming atmosphere for all

At Mamapima, we don’t just serve food — we serve memories. </p>
        </v-card>
         
    </v-row> 
</v-container>
<!-- news -->
<v-container >  
    <v-row>  
        <v-col md="4">  
        <v-card color="lime-accent-4">  
<v-card-title>Summer vibes</v-card-title>
            <v-img src="/images/JD.jpg" 
            class="allign-end text-White "
            height="200"
            cover>
            
            </v-img> 
            <v-card-subtitle>furahidai</v-card-subtitle>
            <v-card-actions>
                <v-btn>hakuna matata</v-btn>
            </v-card-actions>
                
            </v-card>
            </v-col>

        
             <v-col md="4">  
        <v-card color="lime-accent-4">    
              <v-card-title> Memories </v-card-title>
            <v-img src="/images/BL.jpg" 
            class="allign-end text-White "
            height="200"
            cover>
           
            </v-img>  
            <v-card-subtitle>Minister of youthentertainment</v-card-subtitle>
            <v-card-actions>
                <v-btn>Aroooo</v-btn>
            </v-card-actions>
                
            </v-card>
            </v-col>

        
             <v-col md="4">  
        <v-card color="lime-accent-4">  
             <v-card-title> foody</v-card-title>   
            <v-img src="/images/calum-lewis-vA1L1jRTM70-unsplash.jpg" 
            class="allign-end text-White "
            height="200"
            cover>
           
            </v-img>
            <v-card-subtitle>mamapima discounts</v-card-subtitle>
            <v-card-actions>
                <v-btn>Mavitu yawa</v-btn>
            </v-card-actions>
                
            </v-card>
            </v-col>
        
         
    </v-row> 
</v-container> 
<!-- footer -->
<v-container >  
    <v-row>  
       <v-footer class="text-center d-flex flex-column ga-2 py-4" color="lime-accent-4">
                <div class="d-flex ga-3">
                <v-btn icon="'mdi-facebook'" density="comfortable" variant="text" ></v-btn>
                <v-btn icon="'mdi-twitter'" density="comfortable" variant="text" ></v-btn>
                <v-btn icon="'mdi-linkepurple-lighten-1din'" density="comfortable" variant="text" ></v-btn>
                <v-btn icon="'mdi-instagram'" density="comfortable" variant="text" ></v-btn>
                </div>

                <v-divider class="my-2" thickness="2" width="50"></v-divider>

                <div class="text-caption font-weight-regular opacity-60">
                Phasellus feugiat arcu sapien, et iaculis ipsum elementum sit amet. Mauris cursus commodo interdum. Praesent ut risus eget metus luctus accumsan id ultrices nunc. Sed at orci sed massa consectetur dignissim a sit amet dui. Duis commodo vitae velit et faucibus. Morbi vehicula lacinia malesuada. Nulla placerat augue vel ipsum ultrices, cursus iaculis dui sollicitudin. Vestibulum eu ipsum vel diam elementum tempor vel ut orci. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
                </div>

                <v-divider></v-divider>

                <div>
                {{ new Date().getFullYear() }} — <strong>Vuetify</strong>
                </div>
            </v-footer>
         
    </v-row> 
</v-container>

</template>

