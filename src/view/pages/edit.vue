<template>
    <div class="h-full flex flex-col relative">
        <div class=" p-3 my-3 flex items-center justify-between">
            <div class="text-xl font-bold">
                Edit Halaman
            </div>
            <div class=" space-x-2">
                <button @click="handleCancel" class="h-8 bg-gray-200 px-3 rounded hover:bg-gray-300">Batal</button>
                <button @click="handleDraft" class="h-8 bg-gray-200 px-3 rounded hover:bg-gray-300">Simpan sebagai draf</button>
                <button @click="handlePublish" class="h-8 bg-teal-500 px-3 rounded text-teal-50 hover:bg-teal-600">Pembaruan</button>
            </div>
        </div>

        <div class="bg-white p-5 rounded mx-3">
            <div class="mb-5">
                <div class="flex items-center mb-1.5">
                    <span class="text-red-500 mr-1.5 translate-y-0.5">*</span>
                    <span class="font-medium">Judul halaman</span>
                    <i class="ph ph-question text-base ml-1.5"></i>
                </div>
                <input 
                    v-model="form.title" 
                    type="text" 
                    name="title_page" 
                    :class="{'border-red-500!': errors.title}"
                    class="form-input"
                    @input="errors.title = ''"
                >
                <span class="text-red-500 text-xs">{{ errors.title }}</span>
            </div>
            <div class="mb-5">
                <div class="flex items-center mb-1.5">
                    <span class="text-red-500 mr-1.5 translate-y-0.5">*</span>
                    <span class="font-medium">Konten</span>
                    <i class="ph ph-question text-base ml-1.5"></i>
                </div>
                <div class="mb-5">
                    <div 
                        class="border border-gray-300 flex flex-col rounded overflow-hidden"
                        :class="{'border-red-500':errors.content}"
                    >
                        <div class="flex items-center gap-2 p-2 bg-gray-100">
                            <button type="button" @click="editor.chain().focus().undo().run()" class="border border-transparent h-5 w-5 hover:border-gray-300 rounded flex items-center justify-center"><i class="ph ph-arrow-u-up-left"></i></button>
                            <button type="button" @click="editor.chain().focus().redo().run()" class="border border-transparent h-5 w-5 hover:border-gray-300 rounded flex items-center justify-center"><i class="ph ph-arrow-u-up-right"></i></button>
                            <div class="h-3 border-l border-gray-300"></div>
                            <!-- HEADING -->
                            <button 
                                @click="editor.chain().focus().toggleHeading({level: 1}).run()" 
                                class="border border-transparent h-5 w-5 hover:border-gray-300 rounded flex items-center justify-center"
                                :class="{'bg-gray-300': editor?.isActive('heading', {level: 1})}"
                                type="button"
                                >

                                <i class="ph ph-text-h-one"></i>
                            </button>
                            <button 
                                type="button"
                                @click="editor.chain().focus().toggleHeading({level: 2}).run()" 
                                class="border border-transparent h-5 w-5 hover:border-gray-300 rounded flex items-center justify-center"
                                :class="{'bg-gray-300': editor?.isActive('heading', {level: 2})}"
                                >

                                <i class="ph ph-text-h-two"></i>
                            </button>
                            <button 
                                type="button"
                                @click="editor.chain().focus().toggleHeading({level: 3}).run()" 
                                class="border border-transparent h-5 w-5 hover:border-gray-300 rounded flex items-center justify-center"
                                :class="{'bg-gray-300': editor?.isActive('heading', {level: 3})}"
                                >

                                <i class="ph ph-text-h-three"></i>
                            </button>
                            <button 
                                type="button"
                                @click="editor.chain().focus().toggleHeading({level: 4}).run()" 
                                class="border border-transparent h-5 w-5 hover:border-gray-300 rounded flex items-center justify-center"
                                :class="{'bg-gray-300': editor?.isActive('heading', {level: 4})}"
                                >

                                <i class="ph ph-text-h-four"></i>
                            </button>
                            <button 
                                type="button"
                                @click="editor.chain().focus().toggleHeading({level: 5}).run()" 
                                class="border border-transparent h-5 w-5 hover:border-gray-300 rounded flex items-center justify-center"
                                :class="{'bg-gray-300': editor?.isActive('heading', {level: 5})}"
                                >

                                <i class="ph ph-text-h-five"></i>
                            </button>
                            <div class="h-3 border-l border-gray-300"></div>
                            <button type="button" @click="editor.chain().focus().toggleBold().run()" :class="{'bg-gray-300': editor?.isActive('bold')}" class="border border-transparent h-5 w-5 hover:border-gray-300 rounded flex items-center justify-center"><i class="ph ph-text-b"></i></button>
                            <button type="button" @click="editor.chain().focus().toggleItalic().run()" :class="{'bg-gray-300': editor?.isActive('italic')}" class="border border-transparent h-5 w-5 hover:border-gray-300 rounded flex items-center justify-center"><i class="ph ph-text-italic"></i></button>
                            <button type="button" @click="editor.chain().focus().toggleUnderline().run()" :class="{'bg-gray-300': editor?.isActive('underline')}" class="border border-transparent h-5 w-5 hover:border-gray-300 rounded flex items-center justify-center"><i class="ph ph-text-underline"></i></button>
                            <div class="h-3 border-l border-gray-300"></div>
                            <button type="button" @click="editor.chain().focus().toggleBulletList().run()" :class="{'bg-gray-300': editor?.isActive('bulletList')}" class="border border-transparent h-5 w-5 hover:border-gray-300 rounded flex items-center justify-center"><i class="ph ph-list-bullets"></i></button>
                            <button type="button" @click="editor.chain().focus().toggleOrderedList().run()" :class="{'bg-gray-300': editor?.isActive('orderedList')}" class="border border-transparent h-5 w-5 hover:border-gray-300 rounded flex items-center justify-center"><i class="ph ph-list-numbers"></i></button>
                        </div>
                        <editor-content :editor="editor" class="p-3" />
                    </div>
                    <span class="text-red-500 text-xs">{{ errors.content }}</span>
                </div>
            </div>
        </div>
        <div v-if="isLoading" class="absolute inset-0 bg-gray-900/50 flex items-center justify-center">
            <div class="loader"></div>
        </div>
    </div>
</template>

<script setup>
import StarterKit from '@tiptap/starter-kit';
import { useEditor,EditorContent, isActive } from '@tiptap/vue-3';
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import * as PageAPI from '../../api/page.api'
import { useToastStore } from '../../stores/toast';

    const router = useRouter()
    const route = useRoute()
    const toast = useToastStore()

    const isLoading = ref(false)
    const form = reactive({
        id: '',
        title: '',
        content: '',
        type: ''
    })
    
    const errors = reactive({
        title: '',
        content: ''
    })

    const editor = useEditor({
        extensions: [StarterKit],
        content: '',
        onUpdate: ({editor}) => {
            errors.content = ''
            form.content = editor.getHTML()
        }
    })
    const getPage = async () => {
        const id = route.params.id
        const data = await PageAPI.getPageById(id)
        form.id = data._id
        form.title = data.title
        form.content = data.content || ''
        form.type = data.type
        editor.value?.commands.setContent(data.content)
    }
    const handleDraft = () => save(false)
    const handlePublish = () => save(true)
    const handleCancel = () => {
        router.push('/pages')
    }
    const save = async (publish) => {
        errors.title = ''
        errors.content = ''

        if (!form.title.trim()) {
            errors.title = 'Judul wajib diisi'
        }
        if (!editor.value?.getText().trim()) {
            errors.content = 'Kontent wajib diisi'
        }
        if (errors.title || errors.content) return
        isLoading.value = true
        try {
            await PageAPI.updatePage(form.id, {
                title: form.title,
                content: form.content,
                isPublished: publish,
            })
            toast.showToast('Halaman berhasil diperbarui')
            router.push('/pages')

        } catch (error) {
            console.log(error)
        } finally {
            isLoading.value = false
        }
    }

    onMounted(getPage)

    onBeforeUnmount(() => {
        editor.value?.destroy()
    })
</script>


<style>
.ProseMirror {
  min-height: 400px;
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

.ProseMirror h1 {
  font-size: 2rem;          /* 32px */
  font-weight: 700;
  line-height: 1.3;
  margin: 1.5rem 0 1rem;
}

.ProseMirror h2 {
  font-size: 1.75rem;       /* 28px */
  font-weight: 600;
  line-height: 1.35;
  margin: 1.25rem 0 0.75rem;
}

.ProseMirror h3 {
  font-size: 1.5rem;        /* 24px */
  font-weight: 600;
  line-height: 1.4;
  margin: 1rem 0 0.5rem;
}

.ProseMirror h4 {
  font-size: 1.25rem;       /* 20px */
  font-weight: 600;
  line-height: 1.45;
  margin: 0.75rem 0 0.5rem;
}

.ProseMirror h5 {
  font-size: 1.125rem;      /* 18px */
  font-weight: 600;
  line-height: 1.5;
  margin: 0.5rem 0 0.4rem;
}

.ProseMirror h6 {
  font-size: 1rem;          /* 16px */
  font-weight: 600;
  line-height: 1.5;
  margin: 0.5rem 0 0.4rem;
  color: #4b5563;           /* sedikit abu supaya beda */
}

</style>