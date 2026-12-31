/* وين أرخص؟ - Full Client App (localStorage) */
(function () {
  'use strict';
  const CATEGORIES = [
    { id: 'cars', name: 'سيارات', icon: 'fa-car', color: '#3b82f6' },
    { id: 'realestate', name: 'عقارات', icon: 'fa-home', color: '#10b981' },
    { id: 'electronics', name: 'إلكترونيات', icon: 'fa-mobile-alt', color: '#8b5cf6' },
    { id: 'furniture', name: 'أثاث', icon: 'fa-couch', color: '#f59e0b' },
    { id: 'clothes', name: 'ملابس', icon: 'fa-tshirt', color: '#ec4899' },
    { id: 'food', name: 'مواد غذائية', icon: 'fa-shopping-basket', color: '#ef4444' },
    { id: 'building', name: 'مواد البناء', icon: 'fa-hard-hat', color: '#6366f1' },
    { id: 'services', name: 'خدمات', icon: 'fa-tools', color: '#14b8a6' },
    { id: 'jobs', name: 'وظائف', icon: 'fa-briefcase', color: '#0ea5e9' },
    { id: 'used', name: 'مستعمل', icon: 'fa-recycle', color: '#64748b' }
  ];
  const GOVS = ['دمشق','حلب','حمص','حماة','اللاذقية','طرطوس','إدلب','دير الزور','الرقة','الحسكة','درعا','السويداء','القنيطرة'];

  function load(k, d) { try { return JSON.parse(localStorage.getItem('wa_'+k)) || d; } catch { return d; } }
  function save(k, v) { localStorage.setItem('wa_'+k, JSON.stringify(v)); }

  function initDB() {
    if (!load('users', null)) {
      save('users', [
        { id:1, name:'المدير', email:'admin@weinarkhas.sy', phone:'0999999999', password:'admin123', role:'admin' },
        { id:2, name:'بائع تجريبي', email:'demo@weinarkhas.sy', phone:'0912345678', password:'demo123', role:'user' }
      ]);
      save('nextUserId', 3);
    }
    if (!load('ads', null)) {
      save('ads', [
        {id:1,user_id:2,title:'سيارة تويوتا كورولا 2020 للبيع',description:'سيارة بحالة ممتازة.',price:8500,currency:'USD',price_on_contact:0,category:'cars',governorate:'دمشق',city:'المزة',phone:'0991234567',whatsapp:'963991234567',show_phone:1,images:['https://picsum.photos/seed/car1/600/400'],status:'published',views:12,created_at:new Date(Date.now()-36e5).toISOString()},
        {id:2,user_id:2,title:'شقة للبيع في أبو رمانة 120م',description:'شقة مميزة بإطلالة رائعة.',price:95000,currency:'USD',price_on_contact:0,category:'realestate',governorate:'دمشق',city:'أبو رمانة',phone:'0944567890',whatsapp:'963944567890',show_phone:1,images:['https://picsum.photos/seed/home1/600/400'],status:'published',views:8,created_at:new Date(Date.now()-72e5).toISOString()},
        {id:3,user_id:2,title:'آيفون 14 برو ماكس 256 جيجا',description:'جهاز أصلي مع الضمان.',price:750,currency:'USD',price_on_contact:0,category:'electronics',governorate:'حلب',city:'الجميلية',phone:'0933456789',whatsapp:'963933456789',show_phone:1,images:['https://picsum.photos/seed/phone1/600/400'],status:'published',views:25,created_at:new Date(Date.now()-108e5).toISOString()},
        {id:4,user_id:2,title:'طقم كنب مودرن 7 قطع',description:'طقم كنب فاخر.',price:4500000,currency:'SYP',price_on_contact:0,category:'furniture',governorate:'حمص',city:'الوعر',phone:'0955678901',whatsapp:'963955678901',show_phone:1,images:['https://picsum.photos/seed/sofa1/600/400'],status:'published',views:5,created_at:new Date(Date.now()-144e5).toISOString()},
        {id:5,user_id:2,title:'ملابس رجالية جملة',description:'تشكيلة واسعة.',price:0,currency:'USD',price_on_contact:1,category:'clothes',governorate:'دمشق',city:'الحريقة',phone:'0966789012',whatsapp:'963966789012',show_phone:1,images:['https://picsum.photos/seed/cloth1/600/400'],status:'published',views:3,created_at:new Date(Date.now()-180e5).toISOString()},
        {id:6,user_id:2,title:'أسمنت بورتلاند - طن',description:'أسمنت عالي الجودة.',price:85,currency:'USD',price_on_contact:0,category:'building',governorate:'اللاذقية',city:'اللاذقية',phone:'0977890123',whatsapp:'963977890123',show_phone:1,images:['https://picsum.photos/seed/build1/600/400'],status:'published',views:7,created_at:new Date(Date.now()-216e5).toISOString()}
      ]);
      save('nextAdId', 7);
    }
    if (!load('favorites', null)) save('favorites', []);
  }

  function getAds() { return load('ads', []); }
  function getUsers() { return load('users', []); }
  function getFavorites() { return load('favorites', []); }
  function getCurrentUser() { return load('currentUser', null); }
  function setCurrentUser(u) { save('currentUser', u); }

  function formatPrice(ad) {
    if (ad.price_on_contact) return 'السعر عند التواصل';
    return ad.currency === 'USD' ? '$' + Number(ad.price).toLocaleString() : Number(ad.price).toLocaleString() + ' ل.س';
  }
  function timeAgo(d) {
    const h = Math.floor((Date.now() - new Date(d)) / 36e5);
    if (h < 1) return 'منذ دقائق';
    if (h < 24) return 'منذ ' + h + ' ساعة';
    return 'منذ ' + Math.floor(h / 24) + ' يوم';
  }
  function catName(id) { const c = CATEGORIES.find(x => x.id === id); return c ? c.name : id; }
  function toast(msg, type) {
    let t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast';
      t.style.cssText = 'position:fixed;bottom:80px;left:50%;transform:translateX(-50%);background:#0a2540;color:#fff;padding:12px 24px;border-radius:10px;z-index:9999;font-weight:600;box-shadow:0 4px 20px rgba(0,0,0,.3);transition:opacity .3s;';
      document.body.appendChild(t); }
    t.textContent = msg; t.style.background = type === 'error' ? '#dc2626' : '#0a2540'; t.style.opacity = '1';
    setTimeout(function(){ t.style.opacity = '0'; }, 2800);
  }

  function getRoute() {
    var path = location.hash ? location.hash.slice(1).split('?')[0] : location.pathname;
    if (!path || path === '') path = '/';
    var search = location.hash && location.hash.indexOf('?') >= 0 ? location.hash.split('?')[1] : location.search.slice(1);
    const params = new URLSearchParams(search);
    if (path === '/' || path === '/index.html') return { page: 'home' };
    if (path === '/login') return { page: 'login' };
    if (path === '/register') return { page: 'register' };
    if (path === '/ads/create') return { page: 'create' };
    if (path === '/ads/my') return { page: 'myads' };
    if (path === '/favorites') return { page: 'favorites' };
    if (path === '/search') return { page: 'search', q: params.get('q'), category: params.get('category'), gov: params.get('gov') };
    if (path.startsWith('/ad/')) return { page: 'ad', id: parseInt(path.split('/')[2]) };
    if (path.startsWith('/category/')) return { page: 'category', cat: path.split('/')[2] };
    if (path === '/account') return { page: 'account' };
    return { page: 'home' };
  }

  function navigate(url) { if (url.startsWith('/')) { location.hash = url; } else { location.hash = '/' + url; } render(); }

  function pageShell(title, content) {
    return '<div class="spa-page" style="min-height:100vh;background:#f0f4f8;direction:rtl;">' +
      '<header style="background:#0a2540;color:#fff;padding:14px 16px;display:flex;align-items:center;gap:12px;position:sticky;top:0;z-index:50;">' +
      '<button onclick="history.back()" style="background:none;border:none;color:#fff;font-size:20px;cursor:pointer;"><i class="fas fa-arrow-right"></i></button>' +
      '<h1 style="font-size:1.15rem;font-weight:700;flex:1;margin:0;">' + title + '</h1>' +
      '<a href="/" style="color:#d4a017;font-weight:700;"><i class="fas fa-home"></i></a></header>' +
      '<div style="padding:16px;max-width:800px;margin:0 auto;">' + content + '</div></div>';
  }

  function adCardHTML(ad) {
    return '<div class="ad-card" onclick="location.href=\'/ad/' + ad.id + '\'">' +
      '<img class="ad-img" src="' + ((ad.images && ad.images[0]) || 'https://via.placeholder.com/300') + '" alt="" loading="lazy">' +
      '<div class="ad-body"><div class="ad-title">' + ad.title + '</div>' +
      '<div class="ad-price">' + formatPrice(ad) + '</div>' +
      '<div class="ad-meta"><span class="ad-location"><i class="fas fa-map-marker-alt"></i> ' + ad.governorate + '</span>' +
      '<span>' + timeAgo(ad.created_at) + '</span></div></div></div>';
  }

  function renderHomeData() {
    const ads = getAds().filter(function(a){ return a.status === 'published'; }).sort(function(a,b){ return new Date(b.created_at) - new Date(a.created_at); });
    var grid = document.getElementById('categories-grid');
    if (grid) grid.innerHTML = CATEGORIES.slice(0,8).map(function(c){
      return '<div class="category-card" onclick="location.href=\'/category/' + c.id + '\'"><div class="cat-icon" style="background:' + c.color + '"><i class="fas ' + c.icon + '"></i></div><span>' + c.name + '</span></div>';
    }).join('');
    var mgrid = document.getElementById('mobile-cats-grid');
    if (mgrid) {
      var mc = CATEGORIES.slice(0,8).concat([{id:'more',name:'المزيد',icon:'fa-ellipsis-h',color:'#64748b'}]);
      mgrid.innerHTML = mc.map(function(c){
        return '<div class="mobile-cat-card" onclick="location.href=\'' + (c.id==='more'?'/categories':'/category/'+c.id) + '\'"><div class="cat-icon" style="background:' + c.color + '"><i class="fas ' + c.icon + '"></i></div><span>' + c.name + '</span></div>';
      }).join('');
    }
    var latest = document.getElementById('latest-ads');
    if (latest) latest.innerHTML = ads.slice(0,8).map(adCardHTML).join('') || '<p style="text-align:center;color:#888;">لا توجد إعلانات بعد</p>';
    var ml = document.getElementById('mobile-latest-ads');
    if (ml) ml.innerHTML = ads.slice(0,6).map(function(a){
      return '<div class="mobile-ad-card" onclick="location.href=\'/ad/' + a.id + '\'"><img src="' + ((a.images&&a.images[0])||'https://via.placeholder.com/110') + '" alt="" loading="lazy"><div class="info"><div class="title">' + a.title + '</div><div class="price">' + formatPrice(a) + '</div><div class="loc"><i class="fas fa-map-marker-alt"></i> ' + a.governorate + '</div></div></div>';
    }).join('');
    var sections = document.getElementById('category-ads-sections');
    if (sections) {
      var mainCats = ['cars','realestate','electronics','furniture','clothes','building','services'];
      sections.innerHTML = mainCats.map(function(cid){
        var cat = CATEGORIES.find(function(c){ return c.id === cid; });
        var catAds = ads.filter(function(a){ return a.category === cid; }).slice(0,3);
        if (!catAds.length) return '';
        return '<section class="category-ads-block"><div class="block-header"><h3><i class="fas ' + cat.icon + '" style="color:' + cat.color + '"></i> ' + cat.name + '</h3><a href="/category/' + cid + '" class="btn-view-all" style="padding:8px 20px;font-size:.85rem">عرض الكل</a></div><div class="ads-grid">' + catAds.map(adCardHTML).join('') + '</div></section>';
      }).join('');
    }
    var user = getCurrentUser();
    document.querySelectorAll('.btn-login').forEach(function(el){
      if (user) { el.innerHTML = '<i class="fas fa-user"></i> ' + user.name; el.href = '/account'; }
    });
  }

  function renderLogin() {
    return pageShell('تسجيل الدخول',
      '<div style="background:#fff;border-radius:16px;padding:24px;box-shadow:0 4px 20px rgba(0,0,0,.08);"><form id="login-form">' +
      '<div style="margin-bottom:16px;"><label style="display:block;font-weight:600;margin-bottom:6px;">البريد أو الهاتف</label>' +
      '<input type="text" name="login" required placeholder="email@example.com أو 09xxxxxxxx" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:10px;font-family:inherit;font-size:1rem;"></div>' +
      '<div style="margin-bottom:20px;"><label style="display:block;font-weight:600;margin-bottom:6px;">كلمة المرور</label>' +
      '<input type="password" name="password" required style="width:100%;padding:12px;border:1px solid #ddd;border-radius:10px;font-family:inherit;font-size:1rem;"></div>' +
      '<button type="submit" style="width:100%;background:#0a2540;color:#fff;border:none;padding:14px;border-radius:10px;font-weight:700;font-size:1.05rem;cursor:pointer;font-family:inherit;">دخول</button></form>' +
      '<p style="text-align:center;margin-top:16px;color:#666;">ليس لديك حساب؟ <a href="/register" style="color:#d4a017;font-weight:700;">سجل الآن</a></p>' +
      '<div style="margin-top:20px;padding:12px;background:#f5f7fa;border-radius:10px;font-size:.85rem;color:#555;"><strong>حسابات تجريبية:</strong><br>admin@weinarkhas.sy / admin123<br>demo@weinarkhas.sy / demo123</div></div>');
  }

  function renderRegister() {
    return pageShell('إنشاء حساب',
      '<div style="background:#fff;border-radius:16px;padding:24px;box-shadow:0 4px 20px rgba(0,0,0,.08);"><form id="register-form">' +
      '<div style="margin-bottom:14px;"><label style="display:block;font-weight:600;margin-bottom:6px;">الاسم</label><input type="text" name="name" required style="width:100%;padding:12px;border:1px solid #ddd;border-radius:10px;font-family:inherit;"></div>' +
      '<div style="margin-bottom:14px;"><label style="display:block;font-weight:600;margin-bottom:6px;">البريد</label><input type="email" name="email" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:10px;font-family:inherit;"></div>' +
      '<div style="margin-bottom:14px;"><label style="display:block;font-weight:600;margin-bottom:6px;">الهاتف</label><input type="tel" name="phone" required placeholder="09xxxxxxxx" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:10px;font-family:inherit;"></div>' +
      '<div style="margin-bottom:20px;"><label style="display:block;font-weight:600;margin-bottom:6px;">كلمة المرور</label><input type="password" name="password" required minlength="6" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:10px;font-family:inherit;"></div>' +
      '<button type="submit" style="width:100%;background:#d4a017;color:#0a2540;border:none;padding:14px;border-radius:10px;font-weight:700;font-size:1.05rem;cursor:pointer;font-family:inherit;">تسجيل</button></form>' +
      '<p style="text-align:center;margin-top:16px;color:#666;">لديك حساب؟ <a href="/login" style="color:#d4a017;font-weight:700;">دخول</a></p></div>');
  }

  function renderCreateAd() {
    var user = getCurrentUser();
    if (!user) { setTimeout(function(){ navigate('/login'); }, 50); return pageShell('نشر إعلان', '<p style="text-align:center;">يجب تسجيل الدخول...</p>'); }
    return pageShell('نشر إعلان جديد',
      '<form id="create-ad-form" style="background:#fff;border-radius:16px;padding:20px;box-shadow:0 4px 20px rgba(0,0,0,.08);">' +
      '<div style="margin-bottom:14px;"><label style="font-weight:600;display:block;margin-bottom:6px;">عنوان الإعلان *</label><input type="text" name="title" required maxlength="120" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:10px;font-family:inherit;"></div>' +
      '<div style="margin-bottom:14px;"><label style="font-weight:600;display:block;margin-bottom:6px;">الوصف</label><textarea name="description" rows="4" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:10px;font-family:inherit;resize:vertical;"></textarea></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px;">' +
      '<div><label style="font-weight:600;display:block;margin-bottom:6px;">القسم *</label><select name="category" required style="width:100%;padding:12px;border:1px solid #ddd;border-radius:10px;font-family:inherit;"><option value="">اختر</option>' + CATEGORIES.map(function(c){ return '<option value="'+c.id+'">'+c.name+'</option>'; }).join('') + '</select></div>' +
      '<div><label style="font-weight:600;display:block;margin-bottom:6px;">المحافظة *</label><select name="governorate" required style="width:100%;padding:12px;border:1px solid #ddd;border-radius:10px;font-family:inherit;"><option value="">اختر</option>' + GOVS.map(function(g){ return '<option value="'+g+'">'+g+'</option>'; }).join('') + '</select></div></div>' +
      '<div style="margin-bottom:14px;"><label style="font-weight:600;display:block;margin-bottom:6px;">المدينة</label><input type="text" name="city" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:10px;font-family:inherit;"></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px;">' +
      '<div><label style="font-weight:600;display:block;margin-bottom:6px;">السعر</label><input type="number" name="price" min="0" step="any" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:10px;font-family:inherit;"></div>' +
      '<div><label style="font-weight:600;display:block;margin-bottom:6px;">العملة</label><select name="currency" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:10px;font-family:inherit;"><option value="USD">دولار $</option><option value="SYP">ليرة سورية</option></select></div></div>' +
      '<div style="margin-bottom:14px;"><label style="display:flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" name="price_on_contact" value="1"><span style="font-weight:600;">السعر عند التواصل</span></label></div>' +
      '<div style="margin-bottom:14px;"><label style="font-weight:600;display:block;margin-bottom:6px;">رقم الهاتف / واتساب</label><input type="tel" name="phone" value="' + (user.phone||'') + '" placeholder="09xxxxxxxx" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:10px;font-family:inherit;"></div>' +
      '<div style="margin-bottom:14px;"><label style="font-weight:600;display:block;margin-bottom:6px;">الصور (حتى 15)</label>' +
      '<input type="file" id="ad-images" accept="image/*,.heic,.heif" multiple style="width:100%;padding:10px;border:2px dashed #d4a017;border-radius:10px;background:#fffef5;">' +
      '<div id="image-preview" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;"></div></div>' +
      '<button type="submit" style="width:100%;background:#d4a017;color:#0a2540;border:none;padding:14px;border-radius:10px;font-weight:700;font-size:1.1rem;cursor:pointer;font-family:inherit;"><i class="fas fa-paper-plane"></i> نشر الإعلان</button></form>');
  }

  function renderAdDetail(id) {
    var ads = getAds();
    var ad = ads.find(function(a){ return a.id === id; });
    if (!ad) return pageShell('الإعلان', '<p style="text-align:center;">غير موجود</p>');
    ad.views = (ad.views || 0) + 1;
    save('ads', ads);
    var user = getCurrentUser();
    var seller = getUsers().find(function(u){ return u.id === ad.user_id; });
    var isFav = getFavorites().some(function(f){ return user && f.user_id === user.id && f.ad_id === ad.id; });
    var waNumber = (ad.whatsapp || ad.phone || '').replace(/[^0-9]/g, '');
    var waMsg = encodeURIComponent('مرحباً، أنا مهتم بإعلانك على وين أرخص؟\n' + ad.title + '\n' + location.origin + '/ad/' + ad.id);
    var shareUrl = location.origin + '/ad/' + ad.id;
    var imgs = (ad.images && ad.images.length) ? ad.images.map(function(img, i){
      return '<img src="' + img + '" style="width:100%;max-height:360px;object-fit:cover;border-radius:12px;' + (i>0?'display:none;':'') + '" class="ad-gallery-img" data-idx="' + i + '">';
    }).join('') : '<div style="height:200px;background:#eee;border-radius:12px;display:flex;align-items:center;justify-content:center;color:#999;">لا توجد صور</div>';
    return pageShell(ad.title,
      '<div style="background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,.08);"><div style="position:relative;">' + imgs + '</div>' +
      '<div style="padding:20px;"><div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:10px;">' +
      '<h2 style="font-size:1.3rem;font-weight:800;margin:0;flex:1;">' + ad.title + '</h2>' +
      '<button id="fav-btn" style="background:none;border:none;font-size:24px;cursor:pointer;color:' + (isFav?'#ef4444':'#ccc') + ';"><i class="fas fa-heart"></i></button></div>' +
      '<div style="font-size:1.5rem;font-weight:800;color:#b8860b;margin-bottom:12px;">' + formatPrice(ad) + '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:12px;font-size:.9rem;color:#666;margin-bottom:16px;">' +
      '<span><i class="fas fa-map-marker-alt" style="color:#0a2540;"></i> ' + ad.governorate + (ad.city?' - '+ad.city:'') + '</span>' +
      '<span><i class="fas fa-tag"></i> ' + catName(ad.category) + '</span>' +
      '<span><i class="fas fa-clock"></i> ' + timeAgo(ad.created_at) + '</span>' +
      '<span><i class="fas fa-eye"></i> ' + ad.views + ' مشاهدة</span></div>' +
      (ad.description ? '<p style="line-height:1.7;color:#333;margin-bottom:20px;white-space:pre-wrap;">' + ad.description + '</p>' : '') +
      '<div style="background:#f5f7fa;border-radius:12px;padding:14px;margin-bottom:16px;"><div style="font-weight:700;margin-bottom:4px;"><i class="fas fa-user"></i> ' + (seller?seller.name:'بائع') + '</div>' +
      (ad.show_phone && ad.phone ? '<div style="color:#555;"><i class="fas fa-phone"></i> ' + ad.phone + '</div>' : '') + '</div>' +
      '<div style="display:flex;flex-direction:column;gap:10px;">' +
      (waNumber ? '<a href="https://wa.me/' + waNumber + '?text=' + waMsg + '" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;gap:10px;background:#25D366;color:#fff;padding:14px;border-radius:12px;font-weight:700;font-size:1.05rem;text-decoration:none;"><i class="fab fa-whatsapp" style="font-size:22px;"></i> تواصل عبر واتساب</a>' : '') +
      (ad.show_phone && ad.phone ? '<a href="tel:' + ad.phone + '" style="display:flex;align-items:center;justify-content:center;gap:10px;background:#0a2540;color:#fff;padding:14px;border-radius:12px;font-weight:700;text-decoration:none;"><i class="fas fa-phone"></i> اتصال مباشر</a>' : '') +
      '<button id="share-btn" style="display:flex;align-items:center;justify-content:center;gap:10px;background:#fff;color:#0a2540;padding:14px;border-radius:12px;font-weight:700;border:2px solid #0a2540;cursor:pointer;font-family:inherit;font-size:1rem;"><i class="fas fa-share-alt"></i> مشاركة الإعلان</button></div>' +
      '<div id="share-menu" style="display:none;margin-top:12px;background:#f5f7fa;border-radius:12px;padding:12px;">' +
      '<a href="https://wa.me/?text=' + encodeURIComponent(ad.title + ' - ' + formatPrice(ad) + '\n' + shareUrl) + '" target="_blank" style="display:block;padding:10px;color:#25D366;font-weight:600;"><i class="fab fa-whatsapp"></i> واتساب</a>' +
      '<a href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(shareUrl) + '" target="_blank" style="display:block;padding:10px;color:#1877f2;font-weight:600;"><i class="fab fa-facebook"></i> فيسبوك</a>' +
      '<button id="copy-link" style="display:block;width:100%;text-align:right;padding:10px;background:none;border:none;color:#0a2540;font-weight:600;cursor:pointer;font-family:inherit;font-size:1rem;"><i class="fas fa-link"></i> نسخ الرابط</button></div></div></div>');
  }

  function renderMyAds() {
    var user = getCurrentUser();
    if (!user) { setTimeout(function(){ navigate('/login'); },50); return pageShell('إعلاناتي',''); }
    var myAds = getAds().filter(function(a){ return a.user_id === user.id; }).sort(function(a,b){ return new Date(b.created_at)-new Date(a.created_at); });
    return pageShell('إعلاناتي',
      '<div style="margin-bottom:16px;"><a href="/ads/create" style="display:inline-flex;align-items:center;gap:8px;background:#d4a017;color:#0a2540;padding:12px 20px;border-radius:10px;font-weight:700;text-decoration:none;"><i class="fas fa-plus"></i> نشر إعلان جديد</a></div>' +
      (myAds.length === 0 ? '<p style="text-align:center;color:#888;padding:40px 0;">لا توجد إعلانات بعد</p>' :
        myAds.map(function(ad){
          return '<div style="background:#fff;border-radius:14px;padding:14px;margin-bottom:12px;box-shadow:0 2px 12px rgba(0,0,0,.06);display:flex;gap:12px;align-items:center;">' +
            '<img src="' + ((ad.images&&ad.images[0])||'https://via.placeholder.com/80') + '" style="width:80px;height:80px;object-fit:cover;border-radius:10px;flex-shrink:0;">' +
            '<div style="flex:1;min-width:0;"><div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + ad.title + '</div>' +
            '<div style="color:#b8860b;font-weight:700;">' + formatPrice(ad) + '</div>' +
            '<div style="font-size:.8rem;color:#888;">' + timeAgo(ad.created_at) + ' · ' + (ad.views||0) + ' مشاهدة</div></div>' +
            '<div style="display:flex;flex-direction:column;gap:6px;"><a href="/ad/' + ad.id + '" style="background:#0a2540;color:#fff;border:none;padding:6px 12px;border-radius:8px;font-size:.8rem;text-decoration:none;text-align:center;">عرض</a>' +
            '<button class="del-ad-btn" data-id="' + ad.id + '" style="background:#fee2e2;color:#dc2626;border:none;padding:6px 12px;border-radius:8px;font-size:.8rem;cursor:pointer;font-family:inherit;">حذف</button></div></div>';
        }).join('')));
  }

  function renderFavorites() {
    var user = getCurrentUser();
    if (!user) { setTimeout(function(){ navigate('/login'); },50); return pageShell('المفضلة',''); }
    var favIds = getFavorites().filter(function(f){ return f.user_id === user.id; }).map(function(f){ return f.ad_id; });
    var ads = getAds().filter(function(a){ return favIds.indexOf(a.id) >= 0; });
    return pageShell('المفضلة', ads.length === 0 ? '<p style="text-align:center;color:#888;padding:40px 0;">لا توجد إعلانات في المفضلة</p>' :
      '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px;">' + ads.map(adCardHTML).join('') + '</div>');
  }

  function renderCategory(catId) {
    var cat = CATEGORIES.find(function(c){ return c.id === catId; });
    var ads = getAds().filter(function(a){ return a.status==='published' && a.category===catId; }).sort(function(a,b){ return new Date(b.created_at)-new Date(a.created_at); });
    return pageShell(cat ? cat.name : 'القسم',
      '<div style="margin-bottom:16px;"><select id="sort-select" style="padding:8px 12px;border-radius:8px;border:1px solid #ddd;font-family:inherit;">' +
      '<option value="newest">الأحدث</option><option value="price_asc">الأرخص أولاً</option><option value="price_desc">الأغلى أولاً</option></select></div>' +
      '<div id="cat-ads-list" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px;">' +
      (ads.length ? ads.map(adCardHTML).join('') : '<p style="text-align:center;color:#888;">لا توجد إعلانات</p>') + '</div>');
  }

  function renderSearch(route) {
    var ads = getAds().filter(function(a){ return a.status === 'published'; });
    if (route.q) { var q = route.q.toLowerCase(); ads = ads.filter(function(a){ return (a.title||'').toLowerCase().indexOf(q)>=0 || (a.description||'').toLowerCase().indexOf(q)>=0; }); }
    if (route.category) ads = ads.filter(function(a){ return a.category === route.category; });
    if (route.gov) ads = ads.filter(function(a){ return a.governorate === route.gov; });
    ads.sort(function(a,b){ return new Date(b.created_at)-new Date(a.created_at); });
    return pageShell('نتائج البحث',
      '<p style="margin-bottom:16px;color:#666;">' + ads.length + ' نتيجة' + (route.q ? ' لـ "' + route.q + '"' : '') + '</p>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px;">' +
      (ads.length ? ads.map(adCardHTML).join('') : '<p style="text-align:center;color:#888;">لا توجد نتائج</p>') + '</div>');
  }

  function renderAccount() {
    var user = getCurrentUser();
    if (!user) { setTimeout(function(){ navigate('/login'); },50); return pageShell('حسابي',''); }
    return pageShell('حسابي',
      '<div style="background:#fff;border-radius:16px;padding:24px;box-shadow:0 4px 20px rgba(0,0,0,.08);text-align:center;">' +
      '<div style="width:70px;height:70px;background:#0a2540;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 12px;color:#d4a017;font-size:28px;"><i class="fas fa-user"></i></div>' +
      '<h2 style="margin:0 0 4px;">' + user.name + '</h2><p style="color:#666;margin:0 0 20px;">' + (user.email||user.phone||'') + '</p>' +
      '<div style="display:flex;flex-direction:column;gap:10px;">' +
      '<a href="/ads/my" style="background:#0a2540;color:#fff;padding:12px;border-radius:10px;font-weight:700;text-decoration:none;">إعلاناتي</a>' +
      '<a href="/favorites" style="background:#f5f7fa;color:#0a2540;padding:12px;border-radius:10px;font-weight:700;text-decoration:none;">المفضلة</a>' +
      '<a href="/ads/create" style="background:#d4a017;color:#0a2540;padding:12px;border-radius:10px;font-weight:700;text-decoration:none;">نشر إعلان</a>' +
      '<button id="logout-btn" style="background:#fee2e2;color:#dc2626;border:none;padding:12px;border-radius:10px;font-weight:700;cursor:pointer;font-family:inherit;font-size:1rem;">تسجيل الخروج</button></div></div>');
  }

  function render() {
    initDB();
    var route = getRoute();
    var staticEls = ['.main-content','.top-header','.features-bar','.main-footer','.side-panel','.mobile-bottom-nav'];
    if (route.page === 'home') {
      staticEls.forEach(function(s){ var el = document.querySelector(s); if (el) el.style.display = ''; });
      var spa = document.getElementById('spa-content'); if (spa) spa.innerHTML = '';
      renderHomeData();
      return;
    }
    staticEls.forEach(function(s){ var el = document.querySelector(s); if (el) el.style.display = 'none'; });
    var spa = document.getElementById('spa-content');
    if (!spa) { spa = document.createElement('div'); spa.id = 'spa-content'; document.body.appendChild(spa); }
    if (route.page === 'login') spa.innerHTML = renderLogin();
    else if (route.page === 'register') spa.innerHTML = renderRegister();
    else if (route.page === 'create') spa.innerHTML = renderCreateAd();
    else if (route.page === 'myads') spa.innerHTML = renderMyAds();
    else if (route.page === 'favorites') spa.innerHTML = renderFavorites();
    else if (route.page === 'ad') spa.innerHTML = renderAdDetail(route.id);
    else if (route.page === 'category') spa.innerHTML = renderCategory(route.cat);
    else if (route.page === 'search') spa.innerHTML = renderSearch(route);
    else if (route.page === 'account') spa.innerHTML = renderAccount();
    bindPageEvents(route);
  }

  function bindPageEvents(route) {
    var loginForm = document.getElementById('login-form');
    if (loginForm) loginForm.onsubmit = function(e) {
      e.preventDefault();
      var fd = new FormData(loginForm);
      var user = getUsers().find(function(u){ return (u.email===fd.get('login')||u.phone===fd.get('login')) && u.password===fd.get('password'); });
      if (!user) { toast('بيانات الدخول غير صحيحة','error'); return; }
      setCurrentUser({id:user.id,name:user.name,email:user.email,phone:user.phone,role:user.role});
      toast('مرحباً ' + user.name); navigate('/');
    };
    var regForm = document.getElementById('register-form');
    if (regForm) regForm.onsubmit = function(e) {
      e.preventDefault();
      var fd = new FormData(regForm);
      var users = getUsers();
      if (users.some(function(u){ return (fd.get('email')&&u.email===fd.get('email'))||(fd.get('phone')&&u.phone===fd.get('phone')); })) {
        toast('البريد أو الهاتف مسجل مسبقاً','error'); return;
      }
      var id = load('nextUserId', 3);
      var user = {id:id,name:fd.get('name'),email:fd.get('email')||null,phone:fd.get('phone'),password:fd.get('password'),role:'user'};
      users.push(user); save('users',users); save('nextUserId',id+1);
      setCurrentUser({id:id,name:user.name,email:user.email,phone:user.phone,role:'user'});
      toast('تم إنشاء الحساب'); navigate('/');
    };
    var createForm = document.getElementById('create-ad-form');
    if (createForm) {
      var fileInput = document.getElementById('ad-images');
      var preview = document.getElementById('image-preview');
      var selectedFiles = [];
      if (fileInput) fileInput.onchange = function() {
        selectedFiles = Array.from(fileInput.files).slice(0,15);
        preview.innerHTML = '';
        selectedFiles.forEach(function(file, i) {
          var reader = new FileReader();
          reader.onload = function(ev) {
            var div = document.createElement('div');
            div.style.cssText = 'position:relative;width:80px;height:80px;';
            div.innerHTML = '<img src="'+ev.target.result+'" style="width:80px;height:80px;object-fit:cover;border-radius:8px;"><button type="button" data-idx="'+i+'" class="rm-img" style="position:absolute;top:-6px;right:-6px;background:#dc2626;color:#fff;border:none;border-radius:50%;width:22px;height:22px;font-size:12px;cursor:pointer;">×</button>';
            preview.appendChild(div);
          };
          reader.readAsDataURL(file);
        });
      };
      if (preview) preview.addEventListener('click', function(e) {
        if (e.target.classList.contains('rm-img')) {
          selectedFiles.splice(parseInt(e.target.dataset.idx),1);
          var dt = new DataTransfer(); selectedFiles.forEach(function(f){ dt.items.add(f); });
          fileInput.files = dt.files; fileInput.dispatchEvent(new Event('change'));
        }
      });
      createForm.onsubmit = function(e) {
        e.preventDefault();
        var user = getCurrentUser(); if (!user) { navigate('/login'); return; }
        var fd = new FormData(createForm);
        var promises = selectedFiles.map(function(file){ return new Promise(function(res){ var r=new FileReader(); r.onload=function(ev){res(ev.target.result);}; r.readAsDataURL(file); }); });
        Promise.all(promises).then(function(images) {
          var id = load('nextAdId', 7);
          var phone = fd.get('phone') || user.phone || '';
          var ad = {id:id,user_id:user.id,title:fd.get('title'),description:fd.get('description')||'',price:parseFloat(fd.get('price'))||0,currency:fd.get('currency')||'USD',price_on_contact:fd.get('price_on_contact')?1:0,category:fd.get('category'),governorate:fd.get('governorate'),city:fd.get('city')||'',phone:phone,whatsapp:phone.replace(/^0/,'963'),show_phone:1,images:images.length?images:['https://picsum.photos/seed/'+id+'/600/400'],status:'published',views:0,created_at:new Date().toISOString()};
          var ads = getAds(); ads.push(ad); save('ads',ads); save('nextAdId',id+1);
          toast('تم نشر الإعلان بنجاح!'); navigate('/ad/'+id);
        });
      };
    }
    document.querySelectorAll('.del-ad-btn').forEach(function(btn) {
      btn.onclick = function() {
        if (!confirm('هل أنت متأكد من الحذف؟')) return;
        save('ads', getAds().filter(function(a){ return a.id !== parseInt(btn.dataset.id); }));
        toast('تم الحذف'); render();
      };
    });
    var favBtn = document.getElementById('fav-btn');
    if (favBtn) favBtn.onclick = function() {
      var user = getCurrentUser(); if (!user) { navigate('/login'); return; }
      var favs = getFavorites();
      var exists = favs.findIndex(function(f){ return f.user_id===user.id && f.ad_id===route.id; });
      if (exists >= 0) { favs.splice(exists,1); favBtn.style.color='#ccc'; toast('تمت الإزالة من المفضلة'); }
      else { favs.push({user_id:user.id,ad_id:route.id}); favBtn.style.color='#ef4444'; toast('أُضيف إلى المفضلة'); }
      save('favorites', favs);
    };
    var shareBtn = document.getElementById('share-btn');
    var shareMenu = document.getElementById('share-menu');
    if (shareBtn && shareMenu) shareBtn.onclick = function() {
      if (navigator.share) { var ad = getAds().find(function(a){ return a.id===route.id; }); navigator.share({title:ad.title,text:ad.title+' - '+formatPrice(ad),url:location.href}).catch(function(){}); }
      else shareMenu.style.display = shareMenu.style.display==='none'?'block':'none';
    };
    var copyBtn = document.getElementById('copy-link');
    if (copyBtn) copyBtn.onclick = function(){ navigator.clipboard.writeText(location.href).then(function(){ toast('تم نسخ الرابط'); }); };
    var logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) logoutBtn.onclick = function(){ setCurrentUser(null); toast('تم تسجيل الخروج'); navigate('/'); };
    var sortSel = document.getElementById('sort-select');
    if (sortSel && route.cat) sortSel.onchange = function() {
      var ads = getAds().filter(function(a){ return a.status==='published'&&a.category===route.cat; });
      if (sortSel.value==='price_asc') ads.sort(function(a,b){ return (a.price_on_contact-b.price_on_contact)||(a.price-b.price); });
      else if (sortSel.value==='price_desc') ads.sort(function(a,b){ return (a.price_on_contact-b.price_on_contact)||(b.price-a.price); });
      else ads.sort(function(a,b){ return new Date(b.created_at)-new Date(a.created_at); });
      var list = document.getElementById('cat-ads-list');
      if (list) list.innerHTML = ads.map(adCardHTML).join('') || '<p style="text-align:center;color:#888;">لا توجد إعلانات</p>';
    };
  }

  window.addEventListener('popstate', render);
  window.addEventListener('hashchange', render);
  document.addEventListener('DOMContentLoaded', function() {
    initDB();
    document.body.addEventListener('click', function(e) {
      var a = e.target.closest('a');
      if (a && a.href && a.origin === location.origin && !a.target) { e.preventDefault(); navigate(a.pathname + a.search); }
    });
    var searchBtn = document.getElementById('search-btn');
    var searchInput = document.getElementById('search-input');
    if (searchBtn && searchInput) {
      searchBtn.onclick = function() {
        var q = searchInput.value.trim();
        var cat = (document.getElementById('category-select')||{}).value || '';
        var gov = (document.getElementById('governorate-select')||{}).value || '';
        var url = '/search?q=' + encodeURIComponent(q);
        if (cat) url += '&category=' + cat;
        if (gov) url += '&gov=' + gov;
        navigate(url);
      };
      searchInput.onkeypress = function(e){ if (e.key==='Enter') searchBtn.click(); };
    }
    var mobileSearch = document.getElementById('mobile-search-btn');
    if (mobileSearch) mobileSearch.onclick = function(){ navigate('/search'); };
    var menuBtn = document.getElementById('mobile-menu-btn');
    var overlay = document.getElementById('mobile-menu');
    var closeBtn = document.getElementById('close-menu');
    if (menuBtn && overlay) menuBtn.onclick = function(){ overlay.classList.add('open'); };
    if (closeBtn && overlay) closeBtn.onclick = function(){ overlay.classList.remove('open'); };
    render();
  });
})();
