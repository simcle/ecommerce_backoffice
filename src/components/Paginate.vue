<template>
    <div>
        <ul v-if="pages.last_page > 1" class="inline-flex rounded overflow-hidden border divide-x border-gray-300 divide-gray-300 bg-white">
        <li class="h-7 hover:bg-gray-200"><button @click.prevent="$emit('get-page', pages.current_page-1)" :class="[pages.current_page < 2? 'disabled text-zinc-300 cursor-not-allowed!':'cursor-pointer']" class="flex items-center h-full px-2" :disabled="pages.current_page < 2"><i class="ph ph-caret-left"></i></button></li>
        <li v-for="page in rangeOne" :key="page.page" class="h-7" :class="[pages.current_page == page.page ? 'bg-blue-500 text-blue-50':'hover:bg-gray-200']"><a @click.prevent="$emit('get-page', page.page)" href="#" class="flex items-center h-full px-2.5">{{page.page}}</a></li>
        <li v-if="rangeOne.length == 2 && pages.last_page > 10" class="h-7 disabled"><a href="#" class="flex items-center h-full px-2.5">...</a></li>
        <li v-for="page in rangeTwo" :key="page.page" class="h-7" :class="[pages.current_page == page.page ? 'bg-blue-500 text-blue-50':'hover:bg-gray-200']"><a @click.prevent="$emit('get-page', page.page)" href="#" class="flex items-center h-full px-2.5">{{page.page}}</a></li>    
        <li v-if="rangeThree.length == 2" class="h-7 disabled"><a href="#" class="flex items-center h-full px-2.5">...</a></li>
        <li v-for="page in rangeThree" :key="page.page"  class="h-7" :class="[pages.current_page == page.page ? 'bg-blue-500 text-blue-50':'hover:bg-gray-200']"><a @click.prevent="$emit('get-page', page.page)" href="#" class="flex items-center h-full px-2.5">{{page.page}}</a></li>   
        <li class="h-7 hover:bg-gray-200"><button @click.prevent="$emit('get-page', parseInt(pages.current_page)+1)" href="#" :class="[pages.current_page == pages.last_page ? 'disabled text-zinc-300 cursor-not-allowed!':'cursor-pointer']" class="flex items-center h-full px-2" :disabled="pages.current_page == pages.last_page"><i class="ph ph-caret-right"></i></button></li>
    </ul>
    </div>
</template>
<script>
export default {
    props: ['pages'],
    data () {
        return {
            rangeOne: [],
            rangeTwo: [],
            rangeThree: []
        }
    },
    computed: {
        current_page () {
            let val = 0
            val = this.pages.current_page
            return val
        },
        total_page () {
            return this.pages.last_page
        }
    },
    methods: {
        getData (i) {
            this.$emit('get-page', i)
        },
        setPage (val) {
            this.rangeOne = []
            this.rangeTwo = []
            this.rangeThree = []
            if(this.pages.last_page  <= 10 ) {
                for (let i = 0; i < this.pages.last_page ; i++) {
                    this.rangeOne.push({page: i+1})                    
                }
            }else if(this.pages.last_page  > 10 && val < 7){
                for (let i = 0; i < 8; i++) {
                    this.rangeOne.push({page: i+1})                    
                }
                for (let i = 0; i < 2; i++) {
                    this.rangeThree.push({page: this.pages.last_page  + i -1})
                }
            }else if(val <= this.pages.last_page  - 6 && val > 6){
                for (let i = 0; i < 2; i++) {
                    this.rangeOne.push({page: i+1})                    
                }
                for (let i = 0; i < 7; i++) {
                    this.rangeTwo.push({page: parseInt(val)+i -3})                    
                }
                for (let i = 0; i < 2; i++) {
                    this.rangeThree.push({page: this.pages.last_page  + i -1})
                }
            }else{
                for (let i = 0; i < 2; i++) {
                    this.rangeOne.push({page: i+1})                    
                }
                for (let i = 0; i < 9; i++) {
                    this.rangeThree.push({page: this.pages.last_page  +i -8})
                }
            }
        }
    },
    watch: {
        current_page (val) {
            this.setPage(val)
        },
        total_page () {
            this.setPage(this.current_page)
        }
    }

}
</script>