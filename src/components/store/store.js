import vue from "vue"
import vuex from "vuex"

vue.use(vuex)
const likesModule = {
    namespaced:true,
    state:{
        liked: false,
        likes: 10
    },
    getters:{
        total(state){
            return state.likes
        },
        likes(state,getters,rootState ){
            // console.log(state);
            // console.log(rootState);
            return state.likes;
        },
        liked(state){
            return state.liked;
        }
    },
    mutations:{
        toggleLike(state){
            state.liked = ! state.liked;
        },
        increaseLikes(state){
            state.likes += 1;
        },
        decreaseLikes(state){
            state.likes -= 1;
        }
    },
    actions:{
        toggleLike(context){
            
                context.commit("toggleLike");

                if(context.state.liked){
                    context.commit("increaseLikes");
                } else {
                    context.commit("decreaseLikes");
                }
        
        }
    },
}


const store = new vuex.Store({
    state: {
        counter: 0
    },
    getters: {
        counter(state) {
            return state.counter
        },
        doublecounter(state) {
            return state.counter + 2
        },
        multicounter: (state) => (multi) => {
            return state.counter * multi
        },

    },
    mutations: {
        increase(state) {
            state.counter++
        },
        decrease(state) {
            state.counter--
        },
        incre(state, n) {
            state.counter += n
        }
    },
    actions: {
        increaseafter1second({ commit }) {
            setTimeout(() => {
                commit('increase')
            }, 1000);
        }
    },
    modules: {
        likes: likesModule
    }
})

export default store;