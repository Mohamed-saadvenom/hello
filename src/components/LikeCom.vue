<template>
  <div>
    <button v-if="liked" @click="toggleLike">unlike</button>
    <button v-if="!liked" @click="toggleLike" >like</button>
    <div>{{ likes }} likes</div>
  </div>
</template>
<script>
import { mapGetters } from "vuex";
export default {
  computed: {
    ...mapGetters("likesmodule",["likes", "liked"]),
  },
  methods: {
    toggleLike(){
            this.$store.dispatch('toggleLike');
        }
  },
};
</script>
