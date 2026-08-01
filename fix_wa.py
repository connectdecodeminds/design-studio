import os

files_to_update = [
    'src/pages/OnlineCounsellingPage.tsx',
    'src/pages/MentalWellness.tsx',
    'src/pages/CareerCounselling.tsx',
    'src/pages/ParentingGuidance.tsx',
    'src/pages/FAQ.tsx',
]

cta_old = 'className="px-8 py-4 bg-transparent border-2 border-accent text-accent font-semibold rounded-full hover:bg-accent hover:text-white transition-all hover:scale-105 active:scale-95 w-full sm:w-auto h-14 flex items-center justify-center"'
cta_new = 'className="px-8 py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold rounded-full transition-all hover:scale-105 active:scale-95 w-full sm:w-auto h-14 flex items-center justify-center shadow-md hover:shadow-lg border-none"'

for path in files_to_update:
    if os.path.exists(path):
        with open(path, 'r', encoding='utf-8') as f:
            content = f.read()
        if cta_old in content:
            content = content.replace(cta_old, cta_new)
            with open(path, 'w', encoding='utf-8') as f:
                f.write(content)
            print("Updated", path)
            
# NashikPage
nashik_path = 'src/pages/NashikPage.tsx'
if os.path.exists(nashik_path):
    with open(nashik_path, 'r', encoding='utf-8') as f:
        con = f.read()
    old_nashik_1 = 'className="inline-flex items-center justify-center gap-2 px-8 py-6 rounded-full border-2 border-accent text-accent font-semibold hover:bg-accent hover:text-white transition-all text-base"'
    new_nashik_1 = 'className="inline-flex items-center justify-center gap-2 px-8 py-6 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold transition-all text-base shadow-md hover:shadow-lg border-none"'
    con = con.replace(old_nashik_1, new_nashik_1)
    
    old_nashik_2 = 'className="font-semibold text-accent hover:text-primary transition-colors text-sm">Chat on WhatsApp'
    new_nashik_2 = 'className="font-semibold text-[#25D366] hover:text-[#20bd5a] transition-colors text-sm">Chat on WhatsApp'
    con = con.replace(old_nashik_2, new_nashik_2)
    
    with open(nashik_path, 'w', encoding='utf-8') as f:
        f.write(con)
    print("Updated NashikPage")
    
# Footer
footer_path = 'src/components/Footer.tsx'
if os.path.exists(footer_path):
    with open(footer_path, 'r', encoding='utf-8') as f:
        l = f.readlines()
    for i, line in enumerate(l):
        if 'wa.me/919882421008' in line and 'hover:text-primary' in line:
            l[i] = line.replace('hover:text-primary', 'hover:text-[#25D366]')
    with open(footer_path, 'w', encoding='utf-8') as f:
        f.writelines(l)
    print("Updated Footer")
    
# BookingSection
booking_sec = 'src/components/BookingSection.tsx'
if os.path.exists(booking_sec):
    with open(booking_sec, 'r', encoding='utf-8') as f:
        bc = f.read()
        
    bc = bc.replace('variant="outline" size="lg" className="rounded-full px-6 py-6 text-base border-2 w-full hover:bg-gray-50 justify-start"', 
                    'className="rounded-full px-6 py-6 text-base w-full justify-start bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-md hover:shadow-lg font-semibold border-none"')
    bc = bc.replace('<MessageSquare className="mr-2 w-5 h-5 text-primary" />',
                    '<MessageSquare className="mr-2 w-5 h-5" />')
                    
    with open(booking_sec, 'w', encoding='utf-8') as f:
        f.write(bc)
    print("Updated BookingSection")

