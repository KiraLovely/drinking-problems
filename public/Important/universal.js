// --------- SupaBaseClient ---------

const supabaseUrl = 'https://qxidlnuurcfuqcsvwryb.supabase.co';
const supabaseKey = 'sb_publishable_5WbTkW9HL-1tvaEsg1-WRQ_InP2IoLa';

const supabaseClient = window.supabase.createClient(supabaseUrl, supabaseKey);


// --------- NavBar Icon Fetch (function only, doesn't touch the DOM) ---------

async function getNavIcon(name) {
    const { data, error } = await supabaseClient
        .from('loreLeakageImages')
        .select('image_url')
        .eq('image_name', name)
        .single();

    if (error || !data) {
        console.error('Image load failed:', name, error);
        return null;
    }

    return data.image_url;
}


// --------- Everything that touches the navbar waits for the include ---------

document.addEventListener('includes:loaded', async () => {
    console.log('includes loaded');
    // Dropdown hover
    const menuItem = document.getElementById('dropdownCons');
    const dropdown = document.getElementById('dropdownContentCons');
    let timeout;

    function showDropdown() {
        clearTimeout(timeout);
        dropdown.classList.add('show');
    }

    function hideDropdown() {
        timeout = setTimeout(() => {
            dropdown.classList.remove('show');
        }, 333); // in ms
    }

    if (menuItem && dropdown) {
        menuItem.addEventListener('mouseenter', showDropdown);
        menuItem.addEventListener('mouseleave', hideDropdown);
        dropdown.addEventListener('mouseenter', showDropdown);
        dropdown.addEventListener('mouseleave', hideDropdown);
    } else {
        console.warn('Dropdown elements not found, check ids in navBar.html');
    }

    // Logo
    const logo = await getNavIcon('loreLeakageIco');
    const homeImg = document.getElementById('HomeImg_Nav');
    if (homeImg && logo) {
        homeImg.src = logo;
    }
});