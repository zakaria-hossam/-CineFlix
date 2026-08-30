'use strict';

// ==================== Backend Simulation (LocalStorage Database) ====================
class Database {
    constructor() {
        this.dbName = 'cineflix_db';
        this.init();
    }

    init() {
        if (!localStorage.getItem(this.dbName)) {
            const initialData = {
                users: [],
                currentUser: null,
                watchlist: [],
                ratings: {},
                comments: {},
                movies: this.getDefaultMovies()
            };
            localStorage.setItem(this.dbName, JSON.stringify(initialData));
        }
    }

    getData() {
        return JSON.parse(localStorage.getItem(this.dbName));
    }

    setData(data) {
        localStorage.setItem(this.dbName, JSON.stringify(data));
    }

    getDefaultMovies() {
        return [
            { id: 1, title: "Red Notice", description: "عميل الإنتربول يطارد أكثر لصوص الفن المطلوبين في العالم.", image: "https://i.postimg.cc/C5mrM9gh/red-notice.jpg", year: "2021", genre: "action", rating: 6.3, views: 1250000 },
            { id: 2, title: "Spider-Man: Homecoming", description: "بيتر باركر يحاول موازنة حياة المدرسة الثانوية مع كونه Spider-Man.", image: "https://i.postimg.cc/brB48dkY/spider-men.jpg", year: "2017", genre: "action", rating: 7.4, views: 2100000 },
            { id: 3, title: "The Matrix Resurrections", description: "يعود نيو إلى عالم الماتريكس ويواجه reality جديدة.", image: "https://i.postimg.cc/Kv3HBGtL/matrix.jpg", year: "2021", genre: "scifi", rating: 5.6, views: 980000 },
            { id: 4, title: "Eternals", description: "فريق من الأبطال الخالدين يخرج من الظل لحماية الأرض.", image: "https://i.postimg.cc/c4YNZM9V/eternals.jpg", year: "2021", genre: "adventure", rating: 6.3, views: 1100000 },
            { id: 5, title: "Dune: Part One", description: "بول أتريديس يقود ثورة على كوكب صحراوي خطير.", image: "https://i.postimg.cc/Y9jJP1LD/dune.jpg", year: "2021", genre: "scifi", rating: 8.0, views: 1800000 },
            { id: 6, title: "1917", description: "جنديان بريطانيان يخوضان مهمة مستحيلة خلال الحرب العالمية الأولى.", image: "https://i.postimg.cc/q7NwVQQK/1917.jpg", year: "2019", genre: "war", rating: 8.2, views: 1500000 },
            { id: 7, title: "Shang-Chi", description: "شانج شي يجبر على مواجهة ماضيه عندما يتم جره في عالم عصابة العشر خواتم.", image: "https://i.postimg.cc/d1vhmV70/shang-chi.jpg", year: "2021", genre: "action", rating: 7.4, views: 1300000 },
            { id: 8, title: "Casino Royale", description: "جيمس بوند يحصل على ترخيص للقتل ويواجه إرهابيًا في لعبة البوكر.", image: "https://i.postimg.cc/L6r638wM/casino-royale.jpg", year: "2006", genre: "action", rating: 8.0, views: 1700000 },
            { id: 9, title: "The Dark Knight", description: "باتمان يواجه الجوكر، المجرم الذي يريد غرق غوثام في الفوضى.", image: "https://i.postimg.cc/Gt6rKXMj/dark-knight.jpg", year: "2008", genre: "action", rating: 9.0, views: 3200000 },
            { id: 10, title: "Black Panther", description: "تشالا يعود إلى واكاندا ليصبح ملكاً ويواجه عدواً قديماً.", image: "https://i.postimg.cc/hjjBqk6r/panther.jpg", year: "2018", genre: "action", rating: 7.3, views: 1900000 },
            { id: 11, title: "Venom", description: "إيدي بروك يصبح مضيفاً للكائن الفضائي فينوم.", image: "https://i.postimg.cc/QtyrN6rr/venom.jpg", year: "2018", genre: "action", rating: 6.6, views: 1600000 },
            { id: 12, title: "Lord of the Rings", description: "آراغورن يقود جيشاً ضد سورون لإلهاءه عن فرودو.", image: "https://i.postimg.cc/3JgJ9TT4/LOTR.jpg", year: "2003", genre: "fantasy", rating: 9.0, views: 2800000 },
            { id: 13, title: "Saving Private Ryan", description: "فريق من الجنود يخاطر بحياتهم لإنقاذ جندي واحد.", image: "https://i.postimg.cc/VkgsQW5z/saving-private-ryan.jpg", year: "1998", genre: "war", rating: 8.6, views: 1400000 },
            { id: 14, title: "Interstellar", description: "فريق من المستكشفين يسافر عبر ثقب دودي في الفضاء.", image: "https://i.postimg.cc/cHgd3qhJ/interstaller.jpg", year: "2014", genre: "scifi", rating: 8.7, views: 2400000 },
            { id: 15, title: "Gladiator", description: "جنرال روماني يُخذل ويصبح مصارعاً يطالب بالانتقام.", image: "https://i.postimg.cc/y8LKr6rd/gladiator.jpg", year: "2000", genre: "action", rating: 8.5, views: 2000000 },
            { id: 16, title: "Avengers: Endgame", description: "المنتقمون المتبقون يحاولون عكس دمج ثانوس.", image: "https://i.postimg.cc/6QSXtjKx/endgame.jpg", year: "2019", genre: "action", rating: 8.5, views: 3500000 },
            { id: 17, title: "Wonder Woman 1984", description: "ديانا برينس تواجه تهديداً جديداً في عصر التسعينيات.", image: "https://i.postimg.cc/1X0h0yqy/ww84.jpg", year: "2020", genre: "action", rating: 5.4, views: 900000 },
            { id: 18, title: "Captain Marvel", description: "كارول دانفيرز تصبح واحدة من أقوى الأبطال في المجرة.", image: "https://i.postimg.cc/v85swtSC/captain-marvel.jpg", year: "2019", genre: "scifi", rating: 5.4, views: 1050000 }
        ];
    }
}

// ==================== Services ====================
class AuthService {
    constructor(db) {
        this.db = db;
    }

    register(name, email, password) {
        const data = this.db.getData();
        if (data.users.find(u => u.email === email)) {
            return { success: false, message: 'البريد الإلكتروني مستخدم بالفعل' };
        }
        const user = { id: Date.now(), name, email, password, avatar: name.charAt(0).toUpperCase() };
        data.users.push(user);
        data.currentUser = user;
        this.db.setData(data);
        return { success: true, user };
    }

    login(email, password) {
        const data = this.db.getData();
        const user = data.users.find(u => u.email === email && u.password === password);
        if (!user) {
            return { success: false, message: 'بيانات الدخول غير صحيحة' };
        }
        data.currentUser = user;
        this.db.setData(data);
        return { success: true, user };
    }

    logout() {
        const data = this.db.getData();
        data.currentUser = null;
        this.db.setData(data);
    }

    getCurrentUser() {
        return this.db.getData().currentUser;
    }
}

class WatchlistService {
    constructor(db) {
        this.db = db;
    }

    add(movieId) {
        const data = this.db.getData();
        if (!data.watchlist.includes(movieId)) {
            data.watchlist.push(movieId);
            this.db.setData(data);
            return true;
        }
        return false;
    }

    remove(movieId) {
        const data = this.db.getData();
        data.watchlist = data.watchlist.filter(id => id !== movieId);
        this.db.setData(data);
    }

    isInWatchlist(movieId) {
        return this.db.getData().watchlist.includes(movieId);
    }

    getWatchlist() {
        const data = this.db.getData();
        return data.movies.filter(m => data.watchlist.includes(m.id));
    }
}

class RatingService {
    constructor(db) {
        this.db = db;
    }

    rate(movieId, userId, rating) {
        const data = this.db.getData();
        if (!data.ratings[movieId]) data.ratings[movieId] = {};
        data.ratings[movieId][userId] = rating;
        this.db.setData(data);
    }

    getAverageRating(movieId) {
        const data = this.db.getData();
        const ratings = data.ratings[movieId];
        if (!ratings) return 0;
        const values = Object.values(ratings);
        return (values.reduce((a, b) => a + b, 0) / values.length).toFixed(1);
    }

    getUserRating(movieId, userId) {
        const data = this.db.getData();
        return data.ratings[movieId]?.[userId] || 0;
    }
}

class CommentService {
    constructor(db) {
        this.db = db;
    }

    add(movieId, user, text) {
        const data = this.db.getData();
        if (!data.comments[movieId]) data.comments[movieId] = [];
        data.comments[movieId].unshift({
            id: Date.now(),
            user: user.name,
            text,
            date: new Date().toLocaleDateString('ar-EG')
        });
        this.db.setData(data);
    }

    getComments(movieId) {
        return this.db.getData().comments[movieId] || [];
    }
}

// ==================== UI Controller ====================
class UIController {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'dark';
        document.documentElement.setAttribute('data-theme', this.theme);
    }

    toggleTheme() {
        this.theme = this.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', this.theme);
        localStorage.setItem('theme', this.theme);
        const icon = document.querySelector('.theme-toggle i');
        if (icon) icon.className = this.theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    }

    toast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
        toast.innerHTML = `<i class="fas ${icon}"></i><span>${message}</span>`;
        container.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }

    openAuth() {
        const modal = document.getElementById('auth-modal');
        if (modal) modal.classList.add('active');
    }

    closeAuth() {
        const modal = document.getElementById('auth-modal');
        if (modal) modal.classList.remove('active');
    }

    openSearch() {
        const form = document.querySelector('.navbar-form');
        if (form) form.classList.add('active');
    }

    closeSearch() {
        const form = document.querySelector('.navbar-form');
        if (form) form.classList.remove('active');
    }

    openTrailer(title) {
        const modal = document.getElementById('trailer-modal');
        const container = document.getElementById('trailer-container');
        if (!modal || !container) return;
        container.innerHTML = `
            <div style="text-align:center;padding:3rem;">
                <i class="fas fa-play-circle" style="font-size:4rem;color:var(--primary);margin-bottom:1rem;"></i>
                <h3>مشاهدة trailer: ${title || ''}</h3>
                <p style="color:var(--text-muted);margin-top:1rem;">(محاكاة - في البيئة الحقيقية سيتم تشغيل الفيديو هنا)</p>
            </div>`;
        modal.classList.add('active');
    }

    closeTrailer() {
        const modal = document.getElementById('trailer-modal');
        if (modal) modal.classList.remove('active');
    }

    switchTab(tabName) {
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        if (event && event.target) event.target.classList.add('active');
        const tabContent = document.getElementById(`${tabName}-tab`);
        if (tabContent) tabContent.classList.add('active');
    }

    shareMovie() {
        if (navigator.share) {
            navigator.share({ title: document.getElementById('movie-title').textContent, url: window.location.href });
        } else {
            navigator.clipboard.writeText(window.location.href);
            this.toast('تم نسخ الرابط!');
        }
    }

    updateUserSection(user) {
        const section = document.getElementById('user-section');
        if (!section) return;
        if (user) {
            section.innerHTML = `
                <div class="user-avatar" onclick="app.auth.logout()">${user.avatar}</div>
            `;
        } else {
            section.innerHTML = `
                <a href="#" class="navbar-signin" onclick="app.ui.openAuth()">
                    <span>تسجيل الدخول</span>
                    <i class="fas fa-sign-in-alt"></i>
                </a>
            `;
        }
    }
}

// ==================== Movies Controller ====================
class MoviesController {
    constructor(db, ui, watchlist) {
        this.db = db;
        this.ui = ui;
        this.watchlist = watchlist;
        this.page = 1;
        this.perPage = 8;
        this.currentFilter = 'all';
        this.currentYear = 'all';
        this.currentSort = 'featured';
        this.searchQuery = '';
    }

    init() {
        setTimeout(() => {
            const skeleton = document.getElementById('skeleton-loader');
            const grid = document.getElementById('movies-grid');
            if (skeleton) skeleton.style.display = 'none';
            if (grid) grid.style.display = 'grid';
            this.render();
            this.renderCategories();
            this.renderLive();
            this.renderWatchlist();
        }, 1500);

        // Search listeners
        const searchInput = document.getElementById('global-search');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchQuery = e.target.value;
                if (this.searchQuery.length > 2 || this.searchQuery.length === 0) this.search();
            });
        }

        // Auth tabs
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
                document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
                tab.classList.add('active');
                const formId = `${tab.dataset.tab}-form`;
                const form = document.getElementById(formId);
                if (form) form.classList.add('active');
            });
        });

        // Close modals
        document.querySelectorAll('.close-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const modal = btn.closest('.modal');
                if (modal) modal.classList.remove('active');
            });
        });

        // Mobile menu
        const menuBtn = document.querySelector('.navbar-menu-btn');
        if (menuBtn) {
            menuBtn.addEventListener('click', () => {
                document.querySelector('header').classList.toggle('active');
                menuBtn.classList.toggle('active');
            });
        }
    }

    getFilteredMovies() {
        let movies = [...this.db.getData().movies];

        if (this.searchQuery) {
            movies = movies.filter(m => m.title.toLowerCase().includes(this.searchQuery.toLowerCase()));
        }

        if (this.currentFilter !== 'all') {
            movies = movies.filter(m => m.genre === this.currentFilter);
        }

        if (this.currentYear !== 'all') {
            if (this.currentYear === '2024') movies = movies.filter(m => m.year === '2024');
            else if (this.currentYear === '2020-2023') movies = movies.filter(m => parseInt(m.year) >= 2020 && parseInt(m.year) <= 2023);
            else if (this.currentYear === '2010-2019') movies = movies.filter(m => parseInt(m.year) >= 2010 && parseInt(m.year) <= 2019);
            else if (this.currentYear === '2000-2009') movies = movies.filter(m => parseInt(m.year) >= 2000 && parseInt(m.year) <= 2009);
            else if (this.currentYear === '1980-1999') movies = movies.filter(m => parseInt(m.year) >= 1980 && parseInt(m.year) <= 1999);
        }

        if (this.currentSort === 'popular') movies.sort((a, b) => b.views - a.views);
        else if (this.currentSort === 'newest') movies.sort((a, b) => parseInt(b.year) - parseInt(a.year));

        return movies;
    }

    render() {
        const grid = document.getElementById('movies-grid');
        if (!grid) return;
        const movies = this.getFilteredMovies().slice(0, this.page * this.perPage);

        grid.innerHTML = movies.map(movie => this.createMovieCard(movie)).join('');

        // Update results info
        const info = document.getElementById('search-results-info');
        const count = document.getElementById('results-count');
        if (info && count) {
            if (this.searchQuery) {
                info.style.display = 'flex';
                count.textContent = `تم العثور على ${movies.length} نتيجة`;
            } else {
                info.style.display = 'none';
            }
        }
    }

    createMovieCard(movie) {
        const isFav = this.watchlist.isInWatchlist(movie.id);
        return `
            <div class="movie-card" onclick="window.location.href='movie.html?id=${movie.id}'">
                <div class="card-head">
                    <img src="${movie.image}" alt="${movie.title}" class="card-img" loading="lazy">
                    <div class="card-overlay">
                        <div class="bookmark ${isFav ? 'active' : ''}" onclick="event.stopPropagation(); app.watchlist.toggle(${movie.id})">
                            <i class="fas fa-bookmark"></i>
                        </div>
                        <div class="rating"><i class="fas fa-star"></i><span>${movie.rating}</span></div>
                        <div class="play"><i class="fas fa-play-circle"></i></div>
                    </div>
                </div>
                <div class="card-body">
                    <h3 class="card-title">${movie.title}</h3>
                    <div class="card-info">
                        <span class="genre">${this.getGenreLabel(movie.genre)}</span>
                        <span class="year">${movie.year}</span>
                    </div>
                </div>
            </div>
        `;
    }

    getGenreLabel(genre) {
        const labels = {
            action: 'أكشن', adventure: 'مغامرة', animation: 'animation', comedy: 'كوميدي',
            drama: 'دراما', fantasy: 'خيال', horror: 'رعب', scifi: 'خيال علمي', war: 'حرب'
        };
        return labels[genre] || genre;
    }

    renderCategories() {
        const grid = document.getElementById('category-grid');
        if (!grid) return;
        const categories = [
            { name: 'أكشن', total: 100, image: 'https://i.postimg.cc/JzfWFmfC/action.jpg' },
            { name: 'كوميدي', total: 50, image: 'https://i.postimg.cc/CKpxqjL8/comedy.jpg' },
            { name: 'إثارة', total: 20, image: 'https://i.postimg.cc/3rfrBMxY/thriller.webp' },
            { name: 'رعب', total: 80, image: 'https://i.postimg.cc/HkXpdV4k/horror.jpg' },
            { name: 'مغامرة', total: 100, image: 'https://i.postimg.cc/qRRVhRnn/adventure.jpg' },
            { name: 'animation', total: 50, image: 'https://i.postimg.cc/15pmZ8K5/animated.jpg' },
            { name: 'جريمة', total: 20, image: 'https://i.postimg.cc/XvX6Xq95/crime.jpg' },
            { name: 'خيال علمي', total: 80, image: 'https://i.postimg.cc/8568BYKP/sci-fi.jpg' }
        ];
        grid.innerHTML = categories.map(c => `
            <div class="category-card" onclick="app.movies.filterByCategory('${c.name}')">
                <img src="${c.image}" alt="${c.name}" class="card-img">
                <div class="name">${c.name}</div>
                <div class="total">${c.total}</div>
            </div>
        `).join('');
    }

    renderLive() {
        const grid = document.getElementById('live-grid');
        if (!grid) return;
        const liveShows = [
            { title: 'Planet Earth II', episode: 'Season 1 - Islands', viewers: '305K', image: 'https://i.postimg.cc/m26wBrZJ/planet.jpg', avatar: 'https://i.postimg.cc/YCzQjqtt/bbcamerica.jpg' },
            { title: 'Game of Thrones', episode: "Season 5 - Mother's Mercy", viewers: '1.7M', image: 'https://i.postimg.cc/PrY8CrdP/got.jpg', avatar: 'https://i.postimg.cc/ryWpJn3H/HBO-Logo-square.jpg' },
            { title: 'Vikings', episode: 'Season 4 - What Might Have Been', viewers: '468K', image: 'https://i.postimg.cc/RVLZr3MQ/vikins.jpg', avatar: 'https://i.postimg.cc/ryWpJn3H/HBO-Logo-square.jpg' }
        ];
        grid.innerHTML = liveShows.map(show => `
            <div class="live-card">
                <div class="card-head">
                    <img src="${show.image}" alt="${show.title}" class="card-img">
                    <div class="live-badge">مباشر</div>
                    <div class="total-viewers"><i class="fas fa-eye"></i> ${show.viewers}</div>
                    <div class="play"><i class="fas fa-play-circle"></i></div>
                </div>
                <div class="card-body">
                    <img src="${show.avatar}" alt="channel" class="avatar">
                    <h3 class="card-title">${show.title}<br><small style="color:var(--text-muted)">${show.episode}</small></h3>
                </div>
            </div>
        `).join('');
    }

    renderWatchlist() {
        const grid = document.getElementById('watchlist-grid');
        if (!grid) return;
        const movies = this.watchlist.getWatchlist();
        if (movies.length === 0) {
            grid.innerHTML = '<p class="empty-state">لا توجد أفلام في المفضلة. أضف بعض الأفلام!</p>';
            return;
        }
        grid.innerHTML = movies.map(movie => this.createMovieCard(movie)).join('');
    }

    filter() {
        const genreSelect = document.getElementById('genre-filter');
        const yearSelect = document.getElementById('year-filter');
        const sortRadio = document.querySelector('input[name="grade"]:checked');

        if (genreSelect) this.currentFilter = genreSelect.value;
        if (yearSelect) this.currentYear = yearSelect.value;
        if (sortRadio) this.currentSort = sortRadio.id;

        this.page = 1;
        this.render();
    }

    filterByCategory(genre) {
        const select = document.getElementById('genre-filter');
        if (select) {
            const map = { 'أكشن': 'action', 'مغامرة': 'adventure', 'animation': 'animation', 'كوميدي': 'comedy', 'دراما': 'drama', 'خيال': 'fantasy', 'رعب': 'horror', 'خيال علمي': 'scifi', 'حرب': 'war' };
            select.value = map[genre] || 'all';
            this.filter();
            const moviesSection = document.getElementById('movies');
            if (moviesSection) moviesSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    search() {
        this.page = 1;
        this.render();
    }

    clearSearch() {
        this.searchQuery = '';
        const searchInput = document.getElementById('global-search');
        if (searchInput) searchInput.value = '';
        this.render();
    }

    loadMore() {
        this.page++;
        this.render();
    }
}

// ==================== Movie Details Controller ====================
class MovieDetailsController {
    constructor(db, ui, watchlist, rating, comments) {
        this.db = db;
        this.ui = ui;
        this.watchlist = watchlist;
        this.rating = rating;
        this.comments = comments;
        this.currentMovie = null;
    }

    init() {
        const params = new URLSearchParams(window.location.search);
        const movieId = parseInt(params.get('id'));
        const movie = this.db.getData().movies.find(m => m.id === movieId);

        if (!movie) {
            const container = document.getElementById('movie-detail-container');
            if (container) container.innerHTML = '<div class="empty-state">الفيلم غير موجود</div>';
            return;
        }

        this.currentMovie = movie;

        const img = document.getElementById('movie-image');
        const title = document.getElementById('movie-title');
        const desc = document.getElementById('movie-description');
        const year = document.getElementById('movie-year');
        const genre = document.getElementById('movie-genre');

        if (img) img.src = movie.image;
        if (title) title.textContent = movie.title;
        if (desc) desc.textContent = movie.description;
        if (year) year.textContent = `السنة: ${movie.year}`;
        if (genre) genre.textContent = `النوع: ${movie.genre}`;

        this.updateFavButton();
        this.renderRating();
        this.renderComments();
        this.renderRelated(movie);

        // Star click handlers
        document.querySelectorAll('.stars i').forEach(star => {
            star.addEventListener('click', () => {
                const user = this.db.getData().currentUser;
                if (!user) {
                    this.ui.openAuth();
                    return;
                }
                const rating = parseInt(star.dataset.rating);
                this.rating.rate(movie.id, user.id, rating);
                this.ui.toast('تم التقييم بنجاح!');
                this.renderRating();
            });
        });
    }

    updateFavButton() {
        const favText = document.getElementById('fav-text');
        if (favText) {
            const isFav = this.watchlist.isInWatchlist(this.currentMovie.id);
            favText.textContent = isFav ? 'إزالة من المفضلة' : 'إضافة للمفضلة';
        }
    }

    toggleCurrent() {
        const user = this.db.getData().currentUser;
        if (!user) {
            this.ui.openAuth();
            return;
        }
        if (this.watchlist.isInWatchlist(this.currentMovie.id)) {
            this.watchlist.remove(this.currentMovie.id);
            this.ui.toast('تم الإزالة من المفضلة');
        } else {
            this.watchlist.add(this.currentMovie.id);
            this.ui.toast('تمت الإضافة للمفضلة');
        }
        this.updateFavButton();
    }

    renderRating() {
        const avgEl = document.getElementById('avg-rating');
        if (avgEl) {
            const avg = this.rating.getAverageRating(this.currentMovie.id);
            avgEl.textContent = `التقييم: ${avg} / 5`;
        }

        const user = this.db.getData().currentUser;
        if (user) {
            const userRating = this.rating.getUserRating(this.currentMovie.id, user.id);
            document.querySelectorAll('.stars i').forEach((star, index) => {
                if (index < userRating) {
                    star.classList.remove('far');
                    star.classList.add('fas', 'active');
                } else {
                    star.classList.remove('fas', 'active');
                    star.classList.add('far');
                }
            });
        }
    }

    renderComments() {
        const list = document.getElementById('comments-list');
        if (!list) return;
        const comments = this.comments.getComments(this.currentMovie.id);
        if (comments.length === 0) {
            list.innerHTML = '<p style="color:var(--text-muted);text-align:center;">لا توجد تعليقات بعد. كن أول من يعلق!</p>';
            return;
        }
        list.innerHTML = comments.map(c => `
            <div class="comment-item">
                <div class="comment-header">
                    <span class="comment-author">${c.user}</span>
                    <span class="comment-date">${c.date}</span>
                </div>
                <p class="comment-text">${c.text}</p>
            </div>
        `).join('');
    }

    addComment() {
        const user = this.db.getData().currentUser;
        if (!user) {
            this.ui.openAuth();
            return;
        }
        const textEl = document.getElementById('comment-text');
        const text = textEl ? textEl.value.trim() : '';
        if (!text) {
            this.ui.toast('اكتب تعليقاً أولاً', 'error');
            return;
        }
        this.comments.add(this.currentMovie.id, user, text);
        if (textEl) textEl.value = '';
        this.ui.toast('تم نشر التعليق');
        this.renderComments();
    }

    renderRelated(currentMovie) {
        const grid = document.getElementById('related-grid');
        if (!grid) return;
        const related = this.db.getData().movies
            .filter(m => m.genre === currentMovie.genre && m.id !== currentMovie.id)
            .slice(0, 4);

        if (related.length === 0) {
            grid.innerHTML = '<p class="empty-state">لا توجد أفلام مشابهة</p>';
            return;
        }

        grid.innerHTML = related.map(movie => `
            <div class="movie-card" onclick="window.location.href='movie.html?id=${movie.id}'">
                <div class="card-head">
                    <img src="${movie.image}" alt="${movie.title}" class="card-img">
                    <div class="card-overlay">
                        <div class="rating"><i class="fas fa-star"></i><span>${movie.rating}</span></div>
                        <div class="play"><i class="fas fa-play-circle"></i></div>
                    </div>
                </div>
                <div class="card-body">
                    <h3 class="card-title">${movie.title}</h3>
                    <div class="card-info"><span>${movie.year}</span></div>
                </div>
            </div>
        `).join('');
    }
}

// ==================== Watchlist Toggle Helper ====================
WatchlistService.prototype.toggle = function(movieId) {
    if (this.isInWatchlist(movieId)) {
        this.remove(movieId);
        app.ui.toast('تم الإزالة من المفضلة');
    } else {
        this.add(movieId);
        app.ui.toast('تمت الإضافة للمفضلة');
    }
    if (app.movies) {
        app.movies.render();
        app.movies.renderWatchlist();
    }
};

// ==================== App Initialization ====================
const app = {
    db: new Database(),
    ui: new UIController(),
    auth: null,
    watchlist: null,
    rating: null,
    comments: null,
    movies: null,
    movieDetails: null
};

document.addEventListener('DOMContentLoaded', () => {
    app.auth = new AuthService(app.db);
    app.watchlist = new WatchlistService(app.db);
    app.rating = new RatingService(app.db);
    app.comments = new CommentService(app.db);
    app.movies = new MoviesController(app.db, app.ui, app.watchlist);
    app.movieDetails = new MovieDetailsController(app.db, app.ui, app.watchlist, app.rating, app.comments);

    // Auth methods binding
    app.auth.register = function() {
        const nameEl = document.getElementById('register-name');
        const emailEl = document.getElementById('register-email');
        const passwordEl = document.getElementById('register-password');

        const name = nameEl ? nameEl.value : '';
        const email = emailEl ? emailEl.value : '';
        const password = passwordEl ? passwordEl.value : '';

        if (!name || !email || !password) {
            app.ui.toast('يرجى ملء جميع الحقول', 'error');
            return;
        }
        const result = this.register(name, email, password);
        if (result.success) {
            app.ui.toast('تم إنشاء الحساب بنجاح!');
            app.ui.updateUserSection(result.user);
            app.ui.closeAuth();
        } else {
            app.ui.toast(result.message, 'error');
        }
    };

    app.auth.login = function() {
        const emailEl = document.getElementById('login-email');
        const passwordEl = document.getElementById('login-password');

        const email = emailEl ? emailEl.value : '';
        const password = passwordEl ? passwordEl.value : '';

        if (!email || !password) {
            app.ui.toast('يرجى ملء جميع الحقول', 'error');
            return;
        }
        const result = this.login(email, password);
        if (result.success) {
            app.ui.toast('تم تسجيل الدخول!');
            app.ui.updateUserSection(result.user);
            app.ui.closeAuth();
        } else {
            app.ui.toast(result.message, 'error');
        }
    };

    app.auth.logout = function() {
        this.logout();
        app.ui.toast('تم تسجيل الخروج');
        app.ui.updateUserSection(null);
        location.reload();
    };

    app.watchlist.toggleCurrent = function() {
        if (app.movieDetails) app.movieDetails.toggleCurrent();
    };

    app.comments.add = function() {
        if (app.movieDetails) app.movieDetails.addComment();
    };

    // Check current user
    const currentUser = app.auth.getCurrentUser();
    if (currentUser) {
        app.ui.updateUserSection(currentUser);
    }

    // Initialize page
    if (document.getElementById('movies-grid')) {
        app.movies.init();
    }
});
