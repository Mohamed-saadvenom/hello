<template>
  <div>
    <h1>counter</h1>
    <br />
    <p>counter:{{ counter }}</p>
    <br />
    <p>counter:{{ doublecounter }}</p>
    <br />
    <p>counter*3:{{ multicounter }}</p>
    <br />
    <button @click="increase">increase</button>
    <button @click="decrease">decrease</button>
    <button @click="incre">+5</button>
    <button @click="increaseafter1second">+1second</button>
  </div>
</template>

<script>
import { mapGetters, mapMutations } from "vuex";
export default {
  computed: {
    ...mapGetters(["counter", "doublecounter"]),
    multicounter() {
      return this.$store.getters.multicounter(3);
    },
  },
  methods: {
    ...mapMutations(["increase", "decrease"]),
    incre() {
      this.$store.commit("incre", 5);
    },
    increaseafter1second() {
      this.$store.dispatch("increaseafter1second");
    },
  },
};
</script>
