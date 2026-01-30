const { createApp, ref, computed } = Vue;

createApp({
    setup() {
        const profile = ref({
            name: 'mia',
            username: '@miawhitte',
            verified: true,
            bio: 'oiii 💕 ruivinha, fofa, safada e rosinha ♡ sou uma ninfetinha de 18 anos 🎀 aqui tem meus nudes, vídeos longos de masturbacão, pézinhos e posto diariamente! amo avaliar pau e fazer conteúdo...',
            avatar: 'https://image.privacy.com.br/w240/eyJidWNrZXQiOiJzZXJ2ZXJsZXNzaW1hZ2VoYW5kbGVyc291cmNlcHJpdmFjeSIsImtleSI6IjIwMjUtMy05LzEzM2JhNzMzLTc0ZGYtNGJkZC1hYzA2LTI5MjlmNjA5ZmJiZi02Mzg3NzA4Njg2NTg3MDkyNzQuanBlZyJ9?/',
            banner: 'https://image.privacy.com.br/w1080/eyJidWNrZXQiOiJzZXJ2ZXJsZXNzaW1hZ2VoYW5kbGVyc291cmNlcHJpdmFjeSIsImtleSI6IjIwMjUtMTEtMjAvNGQ5Mzk2NjItNTNjMy00MjkxLTlmOGYtZTM1OTkyZjQzZTVhLTYzODk5NTMwMTg4ODAxMTI3NS5wbmcifQ==?/',
            stats: {
                images: 229,
                videos: 46,
                likes: 239, // Screenshot specific
                followers: '33.8K'
            },
            subscription: 'Gratuito'
        });

        const activeTab = ref('posts'); // posts, media

        const showCheckoutModal = ref(false);

        const checkoutForm = ref({
            country: 'Brasil',
            cpf: '',
            email: '',
            nickname: '',
            name: '',
            dob: '',
            phone: ''
        });

        const statsList = computed(() => [
            { icon: 'far fa-image', value: profile.value.stats.images },
            { icon: 'fas fa-video', value: profile.value.stats.videos },
            { icon: 'far fa-heart', value: profile.value.stats.likes },
            { icon: 'far fa-heart', value: profile.value.stats.followers }
        ]);

        const openCheckout = () => {
            showCheckoutModal.value = true;
        };

        const closeCheckout = () => {
            showCheckoutModal.value = false;
        };

        const finalizeCheckout = () => {
            // Mock submission
            Swal.fire({
                title: 'Sucesso!',
                text: 'Cadastro realizado com sucesso.',
                icon: 'success',
                confirmButtonColor: '#FF754D'
            });
            closeCheckout();
        };

        return {
            profile,
            activeTab,
            showCheckoutModal,
            checkoutForm,
            statsList,
            openCheckout,
            closeCheckout,
            finalizeCheckout
        };
    }
}).mount('#app');
