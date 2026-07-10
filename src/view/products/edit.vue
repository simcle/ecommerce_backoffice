<template>
    <div class="h-full flex flex-col">
        <div class=" p-3 my-3 flex items-center justify-between">
            <div class="text-xl font-bold">
                Tambah Produk
            </div>
            <div class=" space-x-2">
                <button @click="handleCancel" class="h-8 bg-gray-200 px-3 rounded hover:bg-gray-300">Batal</button>
                <button @click="handleDraft" class="h-8 bg-gray-200 px-3 rounded hover:bg-gray-300">Simpan sebagai draf</button>
                <button @click="handleSubmit" class="h-8 bg-teal-500 px-3 rounded text-teal-50 hover:bg-teal-600">Pembaruan</button>
            </div>
        </div>

        <div class="flex flex-row flex-1 px-3 overflow-hidden space-x-3">
            <div class="w-[25%]">
                <div class="bg-white p-3  rounded">
                    <div class="mb-2 p-2">
                        <div class=" scale-x-[-1] text-right">
                            <div>
                                <i class="ph ph-megaphone text-base text-orange-500"></i>
                            </div>
                        </div>
                        <span class="text-gray-500 text-xs">
                            Dengan melengkapi informasi produk bisa membatu meningkatkan eksposur produk
                        </span>
                    </div>
                    <ul class="flex flex-col space-y-1.5">
                        <li>
                            <a href="#informasi" @click.prevent="scrollToSection('informasi')" :class="{'bg-gray-100':active == 'informasi'}" class="py-2.5 block text-base px-2 cursor-pointer hover:bg-gray-100 rounded">
                                Informasi dasar
                            </a>
                        </li>
                        <li>
                            <a href="#detail" @click.prevent="scrollToSection('detail')" :class="{'bg-gray-100':active == 'detail'}" class="py-2.5 block text-base px-2 cursor-pointer hover:bg-gray-100 rounded">
                                Detail produk
                            </a>
                        </li>
                        <li>
                            <a href="#penjualan" @click.prevent="scrollToSection('penjualan')" :class="{'bg-gray-100':active == 'penjualan'}" class="py-2.5 block text-base px-2 cursor-pointer hover:bg-gray-100 rounded">
                                Info penjualan
                            </a>
                        </li>
                        <li>
                            <a href="#spesifikasi" @click.prevent="scrollToSection('spesifikasi')" :class="{'bg-gray-100':active == 'spesifikasi'}" class="py-2.5 block text-base px-2 cursor-pointer hover:bg-gray-100 rounded">
                                Spesifikasi
                            </a>
                        </li>
                        <li>
                            <a href="#document" @click.prevent="scrollToSection('document')" :class="{'bg-gray-100':active == 'document'}" class="py-2.5 block text-base px-2 cursor-pointer hover:bg-gray-100 rounded">
                                Dokumen File
                            </a>
                        </li>
                        <li>
                            <a href="#pengiriman" @click.prevent="scrollToSection('pengiriman')" :class="{'bg-gray-100':active == 'pengiriman'}" class="py-2.5 block text-base px-2 cursor-pointer hover:bg-gray-100 rounded">
                                Perngiriman
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            <!-- ADD PRODUK -->
            <div ref="contentRef" class=" overflow-y-auto scroll-smooth max-h-full  px-3 w-full space-y-3">
                <section id="informasi" class="bg-white rounded p-5">
                    <div class="text-lg font-medium mb-5">Informasi dasar</div>
                    <div class="flex items-center">
                        <span class="text-red-500 mr-1.5 translate-y-0.5">*</span>
                        <span class="font-medium">Gambar</span>
                        <i class="ph ph-question text-base ml-1.5"></i>
                    </div>
                    <div class="text-gray-400 mb-3">Sebaiknya sertakan minimal 5 gambar untuk menampilkan produk anda dengan jelas</div>
                    
                    <!-- image uploader -->
                    <image-uploader-grid :error="errors.images" v-model="productForm.images" />
                    <span></span>
                    <div class="my-5">
                        <div class="flex items-center mb-1.5">
                            <span class="text-red-500 mr-1.5 translate-y-0.5">*</span>
                            <span class="font-medium">Nama produk</span>
                            <i class="ph ph-question text-base ml-1.5"></i>
                        </div>
                        <input 
                            v-model="productForm.name" 
                            type="text" 
                            name="product_name" 
                            class="form-input" 
                            :class="{'border-red-500!': errors.name}"
                            autocomplete="off"
                        >
                        <span class="text-red-500 text-xs">{{ errors.name }}</span>
                    </div>
                    <div class="mb-5">
                        <div class="flex items-center mb-1.5">
                            <span class="text-red-500 mr-1.5 translate-y-0.5">*</span>
                            <span class="font-medium">Kategori</span>
                            <i class="ph ph-question text-base ml-1.5"></i>
                        </div>
                        <!-- Cateogry -->
                        <category-tree 
                            v-model="productForm.categoryId"
                            :categories="categories"
                            :error="errors.categoryId"
                        />
                        <span class="text-red-500 text-xs">{{ errors.categoryId }}</span>
                    </div>

                    <div class="mb-5">
                        <div class="flex items-center mb-1.5">
                            <span class="text-red-500 mr-1.5 translate-y-0.5">*</span>
                            <span class="font-medium">Brand</span>
                            <i class="ph ph-question text-base ml-1.5"></i>
                        </div>
                        <!-- Brand -->
                        <select-box
                            v-model="productForm.brandId" 
                            :items="brands"
                            :error="errors.brandId"
                        >
                        </select-box>
                        <span class="text-red-500 text-xs">{{ errors.brandId }}</span>
                    </div>
                    
                </section>

                <!-- Detail Produk -->
                <section id="detail" class="bg-white rounded p-5 mb-5">
                    <div class="text-lg font-medium mb-5">Detail produk</div>
                    <div class="flex items-center mb-1.5">
                        <span class="text-red-500 mr-1.5 translate-y-0.5">*</span>
                        <span class="font-medium">Deskripsi</span>
                        <i class="ph ph-question text-base ml-1.5"></i>
                    </div>
                    <!-- Deskripsi -->
                    <div class="mb-5">
                        <div 
                            class="border border-gray-300 flex flex-col rounded overflow-hidden"
                            :class="{'border-red-500':errors.description}"
                        >
                            <div class="flex items-center gap-2 p-2 bg-gray-100">
                                <button @click="editor.chain().focus().undo().run()" class="border border-transparent h-5 w-5 hover:border-gray-300 rounded flex items-center justify-center"><i class="ph ph-arrow-u-up-left"></i></button>
                                <button @click="editor.chain().focus().redo().run()" class="border border-transparent h-5 w-5 hover:border-gray-300 rounded flex items-center justify-center"><i class="ph ph-arrow-u-up-right"></i></button>
                                <div class="h-3 border-l border-gray-300"></div>
                                <button @click="editor.chain().focus().toggleBold().run()" :class="{'bg-gray-300': editor?.isActive('bold')}" class="border border-transparent h-5 w-5 hover:border-gray-300 rounded flex items-center justify-center"><i class="ph ph-text-b"></i></button>
                                <button @click="editor.chain().focus().toggleItalic().run()" :class="{'bg-gray-300': editor?.isActive('italic')}" class="border border-transparent h-5 w-5 hover:border-gray-300 rounded flex items-center justify-center"><i class="ph ph-text-italic"></i></button>
                                <button @click="editor.chain().focus().toggleUnderline().run()" :class="{'bg-gray-300': editor?.isActive('underline')}" class="border border-transparent h-5 w-5 hover:border-gray-300 rounded flex items-center justify-center"><i class="ph ph-text-underline"></i></button>
                                <div class="h-3 border-l border-gray-300"></div>
                                <button @click="editor.chain().focus().toggleBulletList().run()" :class="{'bg-gray-300': editor?.isActive('bulletList')}" class="border border-transparent h-5 w-5 hover:border-gray-300 rounded flex items-center justify-center"><i class="ph ph-list-bullets"></i></button>
                                <button @click="editor.chain().focus().toggleOrderedList().run()" :class="{'bg-gray-300': editor?.isActive('orderedList')}" class="border border-transparent h-5 w-5 hover:border-gray-300 rounded flex items-center justify-center"><i class="ph ph-list-numbers"></i></button>
                            </div>
                            <editor-content :editor="editor" class="p-3" />
                        </div>
                        <span class="text-red-500 text-xs">{{ errors.description }}</span>
                    </div>

                    <div class="flex items-center mb-1.5">
                        <span class="text-red-500 mr-1.5 translate-y-0.5">*</span>
                        <span class="font-medium">Kondisi</span>
                    </div>

                    <div class="flex items-center space-x-5">
                        <label for="new" class="flex items-center cursor-pointer">
                            <input v-model="productForm.condition" type="radio" value="new" name="condition" id="new" class="peer hidden">
                            <div
                                class="w-4 h-4 rounded-full border-[5px] border-gray-300 
                                    flex items-center justify-center
                                    peer-checked:border-teal-500"
                            >
                            </div>
                            <span class="ml-1.5">Baru</span>
                        </label>
                        <label for="used" class="flex items-center cursor-pointer">
                            <input v-model="productForm.condition" type="radio" value="used" name="condition" id="used" class="peer hidden">
                            <div
                                class="w-4 h-4 rounded-full border-[5px] border-gray-300 
                                    flex items-center justify-center
                                    peer-checked:border-teal-500"
                            >
                            </div>

                            <span class="ml-1.5">Bekas</span>
                        </label>
                    </div>
                </section>

                <!-- Info Penjualan -->
                <section id="penjualan" class="bg-white rounded p-5 mb-5">
                    <div class="text-lg font-medium mb-5">Info penjualan</div>
                    <!-- variant -->
                    <varian-section ref="variantRef" v-model="productForm.variant"  />
                </section>

                <section id="spesifikasi" class="bg-white rounded p-5 mb-5">
                    <product-spesification 
                        v-model="productForm.specifications.items"
                        v-model:enabled="productForm.specifications.enabled" 
                    />
                </section>

                <section id="document" class="bg-white rounded p-5 mb-5">
                    <product-document 
                        ref="documentRef"
                        v-model="productForm.documents.items"
                        v-model:enabled="productForm.documents.enabled"
                    />
                </section>

                <section id="pengiriman" class="bg-white rounded p-5 mb-20">
                    <div class="text-lg font-medium mb-5">Pengiriman</div>

                    <!-- berat paket -->
                    <div class="flex items-center mb-1.5">
                        <span class="text-red-500 mr-1.5 translate-y-0.5">*</span>
                        <span class="font-medium">Berat paket</span>
                        <i class="ph ph-question text-base ml-1.5"></i>
                    </div>
                    <div class="text-gray-400 mb-1.5">Berat paket dalam satuan gram (g)</div>
                    <div class=" w-56 mb-5">
                        <autonumeric
                            v-model="productForm.shipping.weight"
                            :options="[
                                { currencySymbol: '' },
                                { decimalPlaces: 0 },
                                { digitGroupSeparator: '' },
                                { modifyValueOnWheel: false },
                                {emptyInputBehavior: 'null'}
                            ]"
                            class="form-input"
                            :class="{'border-red-500!':errors.shippingWeight}"
                        />
                        <span class="text-red-500 text-xs">{{ errors.shippingWeight }}</span>
                    </div>

                    <!-- dimensi paket -->
                    <div class="flex items-center mb-1.5">
                        <span class="font-medium">Dimensi paket</span>
                        <i class="ph ph-question text-base ml-1.5"></i>
                    </div>
                    <div class="flex items-center space-x-3 mb-5">
                        <div class="relative flex items-center flex-auto">
                            <autonumeric
                                v-model="productForm.shipping.height"
                                :options="[
                                    { currencySymbol: '' },
                                    { decimalPlaces: 0 },
                                    { digitGroupSeparator: '' },
                                    { modifyValueOnWheel: false },
                                    {emptyInputBehavior: 'null'}
                                ]"
                                class="form-input pr-6!"
                                placeholder="Tinggi"
                            />
                            <div class="absolute right-3 ">cm</div>
                        </div>
                        <div class="relative flex items-center flex-auto">
                            <autonumeric
                                v-model="productForm.shipping.width"
                                :options="[
                                    { currencySymbol: '' },
                                    { decimalPlaces: 0 },
                                    { digitGroupSeparator: '' },
                                    { modifyValueOnWheel: false },
                                    {emptyInputBehavior: 'null'}
                                ]"
                                class="form-input pr-6!"
                                placeholder="Lebar"
                            />
                            <div class="absolute right-3 ">cm</div>
                        </div>
                        <div class="relative flex items-center flex-auto">
                            <autonumeric
                                v-model="productForm.shipping.length"
                                :options="[
                                    { currencySymbol: '' },
                                    { decimalPlaces: 0 },
                                    { digitGroupSeparator: '' },
                                    { modifyValueOnWheel: false },
                                    {emptyInputBehavior: 'null'}
                                ]"
                                class="form-input pr-6!"
                                placeholder="Panjang"
                            />
                            <div class="absolute right-3 ">cm</div>
                        </div>
                    </div>

                    <!-- asuransi -->
                    <div class="flex items-center mb-1.5">
                        <span class="text-red-500 mr-1.5 translate-y-0.5">*</span>
                        <span class="font-medium">Asuransi pengiriman</span>
                        <i class="ph ph-question text-base ml-1.5"></i>
                    </div>
                    <div class="flex items-center space-x-5">
                        <label for="optional" class="flex items-center cursor-pointer">
                            <input v-model="productForm.shipping.insurance" type="radio" value="optional" name="insurance" id="optional" class="peer hidden">
                            <div
                                class="w-4 h-4 rounded-full border-[5px] border-gray-300 
                                    flex items-center justify-center
                                    peer-checked:border-teal-500"
                            >
                            </div>
                            <span class="ml-1.5">Opsional</span>
                        </label>
                        <label for="must" class="flex items-center cursor-pointer">
                            <input v-model="productForm.shipping.insurance" type="radio" value="must" name="insurance" id="must" class="peer hidden">
                            <div
                                class="w-4 h-4 rounded-full border-[5px] border-gray-300 
                                    flex items-center justify-center
                                    peer-checked:border-teal-500"
                            >
                            </div>

                            <span class="ml-1.5">Wajib</span>
                        </label>
                    </div>
                    
                </section>
            </div>
        </div>
        <div v-if="isLoading" class="flex items-center justify-center fixed inset-0 bg-gray-900/50">
            <div class="loader"></div>
        </div>
    </div>
</template>

<script setup>
import { watch, onMounted, reactive, ref, nextTick, onBeforeUnmount } from 'vue';
import ImageUploaderGrid from '../../components/ImageUploaderGrid.vue';
import CategoryTree from '../../components/CategoryTree.vue';
import SelectBox from '../../components/SelectBox.vue';
import { useEditor, EditorContent, isActive } from '@tiptap/vue-3';
import StarterKit from '@tiptap/starter-kit';
import VarianSection from '../../components/VarianSection.vue';
import Autonumeric from '../../components/Autonumeric.vue'
import ProductSpesification from '../../components/ProductSpesification.vue';
import ProductDocument from '../../components/ProductDocument.vue';
import * as CategoryAPI from '../../api/category.api'
import * as BrandAPI from '../../api/brand.api'
import * as ProductAPI from '../../api/product.api'
import { useToastStore } from '../../stores/toast';
import { useRoute, useRouter } from 'vue-router';

    const router = useRouter()
    const route = useRoute()
    const toast = useToastStore()

    const categories = ref([])
    const brands = ref([])
    const isLoading = ref(false)
    const documentRef = ref(null)
    const productForm = reactive({
        // informasi penjualan
        name: '',
        categoryId: '',
        brandId: '',
        images: [],

        // detail
        description: '',
        condition: 'new',

        // penjualan
        variant: {
            enabled: false,
            attributes: [],
            variants: [],
            single: {
                price: null,
                stock: null,
                sku: '',
                sale: {
                    type: 'regular',
                    preOrderDays: null
                }
            },
            purchaseLimit: null
        },

        specifications: {
            enabled: false,
            items: []
        },
        documents: {
            enabled: false,
            items: []
        },
        // pengiriman
        shipping: {
            weight: null,
            height: null,
            width: null,
            length: null,
            insurance: 'optional'
        }

    })
    const editor = useEditor({
        extensions: [StarterKit],
        content: '',
        onUpdate: ({editor}) => {
            productForm.description = editor.getHTML()
        }
    })
    const getData = async () => {
        categories.value = await CategoryAPI.getCategory()
        brands.value = await BrandAPI.getBrandLists()
    }

    const variantRef = ref(null)

    const validateVariantSection = () => {
        if (!variantRef.value) return true
        return variantRef.value.validate?.()
    }
    const errors = reactive({
        name: '',
        categoryId: '',
        brandId: '',
        images: '',
        description: '',
        shippingWeight: '',
    })

    const validateProduct = () => {
        const sectionValid = {
            informasi: true,
            detail: true,
            penjualan: true,
            document: true,
            pengiriman: true
        }

        Object.keys(errors).forEach(key => errors[key] = '')

        // INFORMASI
        if (!productForm.images.length) {
            errors.images = 'Minimal 1 gambar wajib diupload'
            sectionValid.informasi = false
        }

        if (!productForm.name.trim()) {
            errors.name = 'Nama produk wajib diisi'
            sectionValid.informasi = false
        }

        if (!productForm.categoryId) {
            errors.categoryId = 'Kategori wajib dipilih'
            sectionValid.informasi = false
        }

        if (!productForm.brandId) {
            errors.brandId = 'Brand wajib dipilih'
            sectionValid.informasi = false
        }

        // DETAIL
        if(!editor.value?.getText().trim()) {
            errors.description = 'Deskripsi wajib diisi'
            sectionValid.detail = false
        }

        // PENJUALAN
        if (!validateVariantSection()) {
            sectionValid.penjualan = false
        }

        // document
        if (productForm.documents.enabled) {
            const valid = documentRef.value.validateDocuments()

            if (!valid) {
                sectionValid.document = false
            }
        }

        // SHIPPING
        if (!productForm.shipping.weight || productForm.shipping.weight <= 0) {
            errors.shippingWeight = 'Berat paket wajib diisi'
            sectionValid.pengiriman = false
        }

        const valid = Object.values(sectionValid).every(v => v === true)

        return { valid, sectionValid }
    }

    const autoClear = (getter, errorKey, conditionFn) => {
        watch(getter, (val) => {
            if (conditionFn(val)) {
                errors[errorKey] = ''
            }
        }, { deep: true })
    }

    autoClear(() => productForm.images, 'images', v => v?.length)
    autoClear(() => productForm.name, 'name', v => v?.trim())
    autoClear(() => productForm.categoryId, 'categoryId', v => v)
    autoClear(() => productForm.brandId, 'brandId', v => v)
    autoClear(() => productForm.description, 'description', v => v?.trim().length > 0)
    autoClear(() => productForm.shipping.weight, 'shippingWeight', v => v > 0)

    // error auto scroll
    const scrollToFirstError = (sectionValid) => {

        if (!sectionValid.informasi) {
            scrollToSection('informasi')
            return
        }

        if (!sectionValid.detail) {
            scrollToSection('detail')
            return
        }

        if (!sectionValid.penjualan) {
            scrollToSection('penjualan')
            return
        }

        if (!sectionValid.document) {
            scrollToSection('document')
            return
        }

        if (!sectionValid.pengiriman) {
            scrollToSection('pengiriman')
            return
        }

    }

    // build payload
    const buildPayload = (status) => {
        const base = {
            name: productForm.name,
            brandId: productForm.brandId,
            categoryId: productForm.categoryId,
            description: productForm.description,
            images: productForm.images,
            shipping: productForm.shipping,
            purchaseLimit: productForm.variant.purchaseLimit || null,
            specifications: {
                enabled: productForm.specifications.enabled,
                items: productForm.specifications.items
            },
            documents: {
                enabled: productForm.documents.enabled,
                items: productForm.documents.items,
            },
            status
        } 

        // SINGLE MODE
        if(!productForm.variant.enabled) {
            return {
                ...base,
                hasVariant: false,
                sku: productForm.variant.single?.sku || null,
                price: productForm.variant.single?.price,
                stock: productForm.variant.single?.stock,
                weight: productForm.variant.single?.weight,
                sale: productForm.variant.single?.sale || {
                    type: 'regular',
                    preOrderDays: null
                }
            }
        }

        // VARIANT MODE
        return {
            ...base,
            hasVariant: true,
            variants: productForm.variant.variants.map(v => ({
                sku: v.sku || null,
                attributes: v.combinations,
                price: v.price,
                stock: v.stock,
                weight: v.weight,
                image: v.image || null,
                sale: v.sale || {
                    type: 'regular',
                    preOrderDays: null
                }
            }))
        }
    }

    // DRAFT 
    const handleDraft = async () => {
        isLoading.value = true
        const productId = route.params.id
        const { valid, sectionValid } = validateProduct()
        if (!valid) {
            scrollToFirstError(sectionValid)
            return
        }

        try {
            const payload = buildPayload('draft') // 🔥 draft

            await ProductAPI.updateProduct(productId, payload)

            toast.showToast('Produk berhasil disimpan sebagai draf')
            router.push('/products')
        } catch (error) {
            toast.showToast('Gagal membuat produk', 'error')
        } finally {
            isLoading.value = false
        }
    }
    // SUMBIT
    const handleSubmit = async () => {
        isLoading.value = true
        const productId = route.params.id
        const {valid, sectionValid} = validateProduct()
        if (!valid) {
            scrollToFirstError(sectionValid)
            isLoading.value = false
            return
        }

        try {
            const payload = buildPayload('published')
            console.log('READY SUBMIT', payload)
            
            await ProductAPI.updateProduct(productId,payload)
            router.push('/products')
            toast.showToast('Produk berhasil diperbarui')
        } catch (error) {
            toast.showToast('Gagal menyimpan produk', 'error')
        } finally {
            isLoading.value = false
        }
    }

    // init
    const active = ref('informasi')
    const contentRef = ref(null)
    const isClickScrolling = ref(false)
    const sectionIds = ['informasi', 'detail', 'penjualan', 'spesifikasi', 'pengiriman']

    const scrollToSection = async (id) => {
        const rootEl = contentRef.value
        if (!rootEl) return

        const el = rootEl.querySelector(`#${id}`)
        if (!el) return

        active.value = id          // 🔥 langsung pindah
        isClickScrolling.value = true

        el.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        })

        // beri delay sedikit agar scroll selesai
        setTimeout(() => {
            isClickScrolling.value = false
        }, 1000)
    }

    const handleScroll = () => {
        if (isClickScrolling.value) return

        const rootEl = contentRef.value
        if (!rootEl) return

        const scrollTop = rootEl.scrollTop

        let current = sectionIds[0]

        sectionIds.forEach(id => {
            const el = rootEl.querySelector(`#${id}`)
            if (!el) return

            if (el.offsetTop - 100 <= scrollTop) {
            current = id
            }
        })

        active.value = current
    }
    
    const mapProductToForm = (data) => {

        // BASIC
        productForm.name = data.name
        productForm.categoryId = data.categoryId
        productForm.brandId = data.brandId
        productForm.images = data.images || []
        productForm.description = data.description || ''
        productForm.condition = data.condition || 'new'

        editor.value?.commands.setContent(data.description || '')

        productForm.shipping = {
            weight: data.shipping?.weight || null,
            height: data.shipping?.height || null,
            width: data.shipping?.width || null,
            length: data.shipping?.length || null,
            insurance: data.shipping?.insurance || 'optional'
        }

        productForm.specifications = {
            enabled: data.specifications?.enabled || false,
            items: data.specifications?.items || []
        }

        productForm.documents = {
            enabled: data.documents?.enabled || false,
            items: data.documents?.items || []
        },

        productForm.variant.purchaseLimit = data.purchaseLimit || null

        /*
        |--------------------------------------------------------------------------
        | SINGLE MODE
        |--------------------------------------------------------------------------
        */
        if (!data.hasVariant) {

            productForm.variant = {
                enabled: false,
                attributes: [],
                variants: [],
                single: {
                    price: data.price ?? null,
                    stock: data.stock ?? null,
                    weight: data.weight ?? null,
                    sku: data.sku ?? '',
                    sale: data.sale ?? {
                        type: 'regular',
                        preOrderDays: null
                    }
                },
                purchaseLimit: data.purchaseLimit ?? null
            }
            return
        }

        /*
        |--------------------------------------------------------------------------
        | VARIANT MODE
        |--------------------------------------------------------------------------
        */
        productForm.variant = {
            enabled: true,
            attributes: extractAttributesFromVariants(data.variants),
            variants: data.variants.map(v => ({
                key: generateKey(v.attributes),
                combinations: v.attributes,
                sku: v.sku ?? '',
                price: v.price ?? null,
                stock: v.stock ?? null,
                weight: v.weight ?? null,
                image: v.image ?? null,
                sale: v.sale ?? {
                    type: 'regular',
                    preOrderDays: null
                },
                errors: {
                    price: '',
                    stock: '',
                    weight: ''
                }
            })),
            single: {
                price: null,
                stock: null,
                sku: '',
                sale: {
                    type: 'regular',
                    preOrderDays: null
                }
            },
            purchaseLimit: data.purchaseLimit ?? null
        }
    }

    const extractAttributesFromVariants = (variants) => {

        const attributeMap = {}

        variants.forEach(v => {
            Object.entries(v.attributes).forEach(([key, value]) => {

            if (!attributeMap[key]) {
                attributeMap[key] = new Set()
            }

            attributeMap[key].add(value)
            })
        })

        return Object.entries(attributeMap).map(([name, values]) => ({
            name,
            values: Array.from(values).map(v => ({ value: v }))
        }))
    }

    const generateKey = (attributes) => {
        return Object.entries(attributes)
            .map(([k, v]) => `${k}:${v}`)
            .join('|')
    }
    
    const loadProduct = async () => {
        isLoading.value = true
        const productId = route.params.id
        try {
            const res = await ProductAPI.getProductById(productId)
            mapProductToForm(res.data)
            await nextTick()
        } catch (error) {
            toast.showToast('Gagal memuat produk', 'error')   
        } finally {
            isLoading.value = false
        }
    }

    const handleCancel = () => {
        router.push('/products')
    }
    onMounted( async () => {
        await getData()
        await loadProduct()
        nextTick(() => {
            contentRef.value?.addEventListener('scroll', handleScroll)
        })
    })

    onBeforeUnmount(() => {
        contentRef.value?.removeEventListener('scroll', handleScroll)

    })
    


</script>


<style>
.ProseMirror {
  min-height: 350px;
}

.ProseMirror:focus {
  outline: none;
}
.ProseMirror ul {
  list-style-type: disc;
  padding-left: 1.5rem;
}

.ProseMirror ol {
  list-style-type: decimal;
  padding-left: 1.5rem;
}

</style>