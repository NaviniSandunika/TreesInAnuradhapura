/*
 * Plant list page (treeList.html): the plants in the grid and the grid setup.
 * Each plant's button links to the chapter section that discusses it.
 * Needs jQuery and the elastiGrid scripts, loaded before this file.
 */
$(function() {
    $("#elastic_grid_demo").elastic_grid({
        //            'showAllText' : '<span>සියලුම-ශාක</span>',
        'showAllText': 'All',
        'filterEffect': 'fallperspective', // moveup, scaleup, fallperspective, fly, flip, helix , popup
        'hoverDirection': true,
        'hoverDelay': 0,
        'hoverInverse': false,
        'expandingSpeed': 500,
        'expandingHeight': 500,
        'items': [
            {
                'title': 'බෝධි වෘක්ෂය',
                'description': '\
විද්‍යාත්මක නාමය : Ficus religiosa Linn. <br>\
කුලය : MORACEAE<br>\
සිංහල නාම: බෝ, ඇසතු<br>\
ද්‍රවිඩ නාම : අරසා, අස්වර්තම්<br>\
හිංදි නාම : පිපලවෘක්ෂ<br>\
බෙංගාලි නාම : අශ්වත්ථ<br>\
ඉංග්‍රීසි නාම : Poplar Leaved Fig Tree<br>\
සංස්කෘත නාම : අශ්වත්ථ',
                'thumbnail': ['images/trees/trees/bo/small/sacred_fig1.webp', 'images/trees/trees/bo/small/sacred_fig2.webp', 'images/trees/trees/bo/small/sacred_fig3.webp', 'images/trees/trees/bo/small/sacred_fig4.webp'],
                'large': ['images/trees/trees/bo/sacred_fig1.webp', 'images/trees/trees/bo/sacred_fig2.webp', 'images/trees/trees/bo/sacred_fig3.webp', 'images/trees/trees/bo/sacred_fig4.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section2',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },
                                         {
                'title': 'නුග ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Ficus Bengalensis Linn. <br>\
කුලය : MORACEAE MULBERRY or URTICACEAE (NETTLE FAMILY)<br>\
සිංහල නාම:  <br>\
වෙනත් නාම: නිග්‍රොධ, බහුපාද, රක්තඵල, වෛශ්‍රවණාවාස, ක්ෂීරී<br>\
ද්‍රවිඩ නාම : අලමරම්<br>\
හිංදි නාම : බර්, බර්ගද්<br>\
බෙංගාලි නාම : වට, වටගාජ්<br>\
ඉංග්‍රීසි නාම : Banyan tree<br>\
සංස්කෘත නාම : වට, න්‍යග්‍රෝධ'
,
                'thumbnail': ['images/trees/trees/nuga/small/banyan_fig1.webp', 'images/trees/trees/nuga/small/banyan_fig2.webp', 'images/trees/trees/nuga/small/banyan_fig3.webp', 'images/trees/trees/nuga/small/banyan_fig4.webp'],
                'large': ['images/trees/trees/nuga/banyan_fig1.webp', 'images/trees/trees/nuga/banyan_fig2.webp', 'images/trees/trees/nuga/banyan_fig3.webp', 'images/trees/trees/nuga/banyan_fig4.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section3',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },
                                         {
                'title': 'කිරිපළු ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Buchanania angustifolia Roxb. <br>\
කුලය : ANACARDIACEAE<br>\
වෙනත් නම් :  කිරීක, නන්දිවෘක්ෂ',
                'thumbnail': ['images/trees/trees/kiripalu/small/0.webp','images/trees/trees/kiripalu/small/1.webp', 'images/trees/trees/kiripalu/small/2.webp'],
                'large': ['images/trees/trees/kiripalu/0.webp', 'images/trees/trees/kiripalu/1.webp', 'images/trees/trees/kiripalu/2.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section4',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },
                                           {
                'title': 'පුළිල',
                'description': '\
විද්‍යාත්මක නාමය : Ficus lacor Buch.-Ham.<br>\
කුලය :  Moraceae<br>\
සිංහල නාම: කපුටු බෝ, එලනුග, කිරිපෙල්ල <br>\
ද්‍රවිඩ නාම : ඡවි<br>\
හිංදි, බෙංගාලි නාම : රාම්, අන්ජිර<br>\
ඉංග්‍රීසි නාම :  <br>\
සංස්කෘත නාම : පර්කටී, පිප්පල',
                'thumbnail': ['images/trees/trees/pulila/small/1.webp','images/trees/trees/pulila/small/2.webp', 'images/trees/trees/pulila/small/3.webp'],
                'large': ['images/trees/trees/pulila/1.webp', 'images/trees/trees/pulila/2.webp', 'images/trees/trees/pulila/3.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section5',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },
                                                                  {
                'title': 'සඳුන් ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Santalum album L.<br>\
කුලය : SANTALACEAE<br>\
සිංහල නාම: සුදුහඳුන් <br>\
ද්‍රවිඩ නාම : සන්දන මාරම්, සන්දන කට්ටයි<br>\
හිංදි නාම : සඵෙද්චන්දන<br>\
බෙංගාලි නාම : සාදාචන්දන<br>\
ඉංග්‍රීසි නාම : Sandalwood, White sandalwood<br>\
සංස්කෘත නාම : ශ්වේත චන්දන, ග්‍රී ඛණ්ඩ',
                'thumbnail': ['images/trees/trees/suduhandun/small/1.webp','images/trees/trees/suduhandun/small/2.webp', 'images/trees/trees/suduhandun/small/3.webp', 'images/trees/trees/suduhandun/small/4.webp', 'images/trees/trees/suduhandun/small/5.webp'],
                'large': ['images/trees/trees/suduhandun/1.webp', 'images/trees/trees/suduhandun/2.webp', 'images/trees/trees/suduhandun/3.webp', 'images/trees/trees/suduhandun/4.webp', 'images/trees/trees/suduhandun/5.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section5',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },
                                                                                         {
                'title': 'රත්හඳුන් ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Pterocarpus santalinus L.f.<br>\
කුලය : LEGUMINOSAE<br>\
ද්‍රවිඩ නාම : ශෙන් චන්දනම්’<br>\
හිංදි නාම : ලාල්චන්දන<br>\
බෙංගාලි නාම : රත්ත චන්දන<br>\
ඉංග්‍රීසි නාම : Red sandal wood, Ruby wood<br>\
සංස්කෘත නාම : රක්ත චන්දන, ලෝහිත, ක්ෂුද්‍රචන්දන, ප්‍රවාලඵල, තිලපර්ණ',
                'thumbnail': ['images/trees/trees/rathsandun/small/1.webp','images/trees/trees/rathsandun/small/2.webp', 'images/trees/trees/rathsandun/small/3.webp', 'images/trees/trees/rathsandun/small/4.webp', 'images/trees/trees/rathsandun/small/5.webp'],
                'large': ['images/trees/trees/rathsandun/1.webp', 'images/trees/trees/rathsandun/2.webp', 'images/trees/trees/rathsandun/3.webp', 'images/trees/trees/rathsandun/4.webp', 'images/trees/trees/rathsandun/5.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section6',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },
                                                                                                             {
                'title': 'සල් ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Shorea robusta Gaertn. f.<br>\
කුලය : DIPTEROCARPACEAE<br>\
සිංහල නාම:  <br>\
ද්‍රවිඩ නාම : කුංගිලියම්<br>\
හිංදි නාම : සාල  <br>\
බෙංගාලි නාම : ශාල <br>\
ඉංග්‍රීසි නාම : Sal tree<br>\
සංස්කෘත නාම : ශාල ',
                'thumbnail': ['images/trees/trees/sal/small/1.webp','images/trees/trees/sal/small/2.webp', 'images/trees/trees/sal/small/3.webp', 'images/trees/trees/sal/small/4.webp'],
                'large': ['images/trees/trees/sal/1.webp', 'images/trees/trees/sal/2.webp', 'images/trees/trees/sal/3.webp', 'images/trees/trees/sal/4.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section7',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },

                                                                                                                                       {
                'title': 'සපු ශාකය (චම්පක) <br><h3>ගිනි සපු</h3>',
                'description': '\
විද්‍යාත්මක නාමය : Michelia champaca <br>\
කුලය : MAGNOLIACEAE  <br>\
ද්‍රවිඩ නාම : චම්බුගා<br>\
ඉංග්‍රීසි නාම : Champak tree',
                'thumbnail': ['images/trees/trees/sapu/ginisapu/small/1.webp','images/trees/trees/sapu/ginisapu/small/2.webp', 'images/trees/trees/sapu/ginisapu/small/3.webp'],
                'large': ['images/trees/trees/sapu/ginisapu/1.webp', 'images/trees/trees/sapu/ginisapu/2.webp', 'images/trees/trees/sapu/ginisapu/3.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය - ශාක',
                    'url': 'Trees.html#section7',
                    'new_window': false
                },{
                    'title': 'පරිච්ජේදය - මල්',
                    'url': 'Flowers.html#section13',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග', 'මල් වර්ග']
            },
                                                                                    {
                'title': 'සපු ශාකය (චම්පක)<br><h3>වල් සපු</h3>',
                'description': '\
විද්‍යාත්මක නාමය : Michelia nilagirica<br>\
කුලය : MAGNOLIACEAE',
                'thumbnail': ['images/trees/trees/sapu/walsapu/small/1.webp','images/trees/trees/sapu/walsapu/small/2.webp', 'images/trees/trees/sapu/walsapu/small/3.webp', 'images/trees/trees/sapu/walsapu/small/4.webp'],
                'large': ['images/trees/trees/sapu/walsapu/1.webp', 'images/trees/trees/sapu/walsapu/2.webp', 'images/trees/trees/sapu/walsapu/3.webp', 'images/trees/trees/sapu/walsapu/4.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය - ශාක',
                    'url': 'Trees.html#section7',
                    'new_window': false
                },{
                    'title': 'පරිච්ජේදය - මල්',
                    'url': 'Flowers.html#section13',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග', 'මල් වර්ග']
            },                                           {
                'title': 'සපු ශාකය (චම්පක) <br><h3>වන සපු</h3>',
                'description': '\
විද්‍යාත්මක නාමය : Cananga odorata<br>\
කුලය : ANNONACEAE<br>\
ඉංග්‍රීසි නාම : Ylangylang',
                'thumbnail': ['images/trees/trees/sapu/wanasapu/small/1.webp','images/trees/trees/sapu/wanasapu/small/2.webp', 'images/trees/trees/sapu/wanasapu/small/3.webp', 'images/trees/trees/sapu/wanasapu/small/4.webp', 'images/trees/trees/sapu/wanasapu/small/5.webp', 'images/trees/trees/sapu/wanasapu/small/6.webp'],
                'large': ['images/trees/trees/sapu/wanasapu/1.webp', 'images/trees/trees/sapu/wanasapu/2.webp', 'images/trees/trees/sapu/wanasapu/3.webp', 'images/trees/trees/sapu/wanasapu/4.webp', 'images/trees/trees/sapu/wanasapu/5.webp', 'images/trees/trees/sapu/wanasapu/6.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය - ශාක',
                    'url': 'Trees.html#section7',
                    'new_window': false
                },{
                    'title': 'පරිච්ජේදය - මල්',
                    'url': 'Flowers.html#section13',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග', 'මල් වර්ග']
            },
                                                                                   {
                'title': 'අශෝක ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Saraca asoka (Roxb.) de Wilde  <br>\
කුලය : LEGUMUINOSAE  <br>\
සිංහල නාම: රතඔලා <br>\
ද්‍රවිඩ නාම : අසෝගම්, අසෝක <br>\
ඉංග්‍රීසි නාම : Ashoka tree <br>\
සංස්කෘත නාම : අසෝක',
                'thumbnail': ['images/trees/trees/ashoka/small/Ashoka-tree-1.webp','images/trees/trees/ashoka/small/Ashoka-tree-2.webp','images/trees/trees/ashoka/small/Ashoka-tree-3.webp','images/trees/trees/ashoka/small/Ashoka-tree-4.webp'],
                'large': ['images/trees/trees/ashoka/Ashoka-tree-1.webp','images/trees/trees/ashoka/Ashoka-tree-2.webp','images/trees/trees/ashoka/Ashoka-tree-3.webp','images/trees/trees/ashoka/Ashoka-tree-4.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section7',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },
                                           {
                'title': 'නා ශාකය (නාග ගස්)</br><h4>Mesua ferrea L. </h4>',
                'description': '\
විද්‍යාත්මක නාමය : Mesua ferrea L. <br>\
කුලය : Calophyllaceae<br>\
ඉංග්‍රීසි නාම : Ceylon ironwood',
                'thumbnail': ['images/trees/trees/na/small/Ceylon-ironwood-1.webp','images/trees/trees/na/small/Ceylon-ironwood-2.webp','images/trees/trees/na/small/Ceylon-ironwood-3.webp','images/trees/trees/na/small/Ceylon-ironwood-4.webp','images/trees/trees/na/small/Ceylon-ironwood-5.webp'],
                'large': ['images/trees/trees/na/Ceylon-ironwood-1.webp','images/trees/trees/na/Ceylon-ironwood-2.webp','images/trees/trees/na/Ceylon-ironwood-3.webp', 'images/trees/trees/na/Ceylon-ironwood-4.webp', 'images/trees/trees/na/Ceylon-ironwood-5.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section8',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },  {
                'title': 'නා ශාකය (නාග ගස්)</br><h4>Mesua Nagassarium</h4>',
                'description': '\
විද්‍යාත්මක නාමය : Mesua Nagassarium<br>\
කුලය : Calophyllaceae<br>\
ඉංග්‍රීසි නාම : Ceylon ironwood',
                'thumbnail': ['images/trees/trees/na/nagasarium/small/1.webp','images/trees/trees/na/nagasarium/small/2.webp'],
                'large': ['images/trees/trees/na/nagasarium/1.webp','images/trees/trees/na/nagasarium/2.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section8',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },
                                                                     {
                'title': 'හිඹුල් ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Ceiba Pentandra<br>\
කුලය : BOMBOCACEAE<br>\
ද්‍රවිඩ නාම : ඉලවම්, කරුක්කනම්, පන්ජි<br>\
හිංදි නාම : හැට්ටියන්, කටන් සැනොඩිසෙමාල්  <br>\
ඉංග්‍රීසි නාම : White silk cotton <br>\
සංස්කෘත නාම : විරායු, කූට ශාල්මලි, මෝච, රෝචනා ',
                'thumbnail': ['images/trees/trees/himbul/small/1.webp','images/trees/trees/himbul/small/2.webp','images/trees/trees/himbul/small/3.webp','images/trees/trees/himbul/small/4.webp','images/trees/trees/himbul/small/5.webp','images/trees/trees/himbul/small/6.webp'],
                'large': ['images/trees/trees/himbul/1.webp','images/trees/trees/himbul/2.webp','images/trees/trees/himbul/3.webp', 'images/trees/trees/himbul/4.webp', 'images/trees/trees/himbul/5.webp', 'images/trees/trees/himbul/6.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section8',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },
                                          {
                'title': 'කොලොම් ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Adina cordifolia (Roxb.)  <br>\
කුලය : RUBIACEAE  <br>\
සිංහල නාම: කොලොන්, කොලොනි  <br>\
හිංදි නාම : හල්ද්‍රා  <br>\
බෙංගාලි නාම : කේලිකදම්<br>\
සංස්කෘත නාම : ධාරකදම්බ ',
                'thumbnail': ['images/trees/trees/kolom/small/1.webp','images/trees/trees/kolom/small/2.webp'],
                'large': ['images/trees/trees/kolom/1.webp','images/trees/trees/kolom/2.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section8',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },
                                          {
                'title': 'දිඹුල් ශාකය (අට්ටික්කා)',
                'description': '\
විද්‍යාත්මක නාමය : Ficus racemosa L.<br>\
කුලය : MORACEAE<br>\
සිංහල නාම: අත්තික්කා, දිඹුල්, කෝඳුරු<br>\
ද්‍රවිඩ නාම : අත්ති, බාරසා <br>\
ඉංග්‍රීසි නාම : Country fig, Cluster fig <br>\
සංස්කෘත නාම : උදුම්බර ',
                'thumbnail': ['images/trees/trees/attikka/small/1.webp','images/trees/trees/attikka/small/2.webp','images/trees/trees/attikka/small/3.webp'],
                'large': ['images/trees/trees/attikka/1.webp','images/trees/trees/attikka/2.webp','images/trees/trees/attikka/3.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section9',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },
                                                                  {
                'title': 'මොර ශාකය/මොර ශාකයේ ලෑලි (පියාපෝරු)',
                'description': '\
විද්‍යාත්මක නාමය : Nephelium Longana Camb <br>\
කුලය : SAPINDACEAE<br>\
සිංහල නාම: පැණි මොර හා ඇට මොර <br>\
ද්‍රවිඩ නාම : නුරායි <br>\
බෙංගාලි නාම : ආංශඵල <br>\
ඉංග්‍රීසි නාම : Longan',
                'thumbnail': ['images/trees/trees/mora/small/1.webp','images/trees/trees/mora/small/2.webp','images/trees/trees/mora/small/3.webp'],
                'large': ['images/trees/trees/mora/1.webp','images/trees/trees/mora/2.webp','images/trees/trees/mora/3.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section9',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },
                                                                                       {
                'title': 'දොඹ ශාකය (පුන්නාග)',
                'description': '\
විද්‍යාත්මක නාමය : Calophyllum inophyllum L.<br>\
කුලය : GUTTIFERAE<br>\
ද්‍රවිඩ නාම : පුන්නාගම්, දොමක්කොටි<br>\
හිංදි නාම : සුල්තානචම්පා<br>\
බෙංගාලි නාම : සුල්තාන්, චංපා, කාඨචාංපා <br>\
ඉංග්‍රීසි නාම : Alexandrian loural, Dilo oil tree<br>\
සංස්කෘත නාම : පුන්නාහ ',
                'thumbnail': ['images/trees/trees/domba/small/1.webp','images/trees/trees/domba/small/2.webp','images/trees/trees/domba/small/3.webp','images/trees/trees/domba/small/4.webp'],
                'large': ['images/trees/trees/domba/1.webp','images/trees/trees/domba/2.webp','images/trees/trees/domba/3.webp','images/trees/trees/domba/4.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section9',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },
                                         {
                'title': 'කොකුම් ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Eokoona Zeylanica Thw.  <br>\
කුලය : CELASTRACEAE   <br>\
සිංහල නාම: කොකුම්, වනපොතු, ඇට, කොකුන් පොතු <br>',
                'thumbnail': ['images/trees/trees/kokum/small/1.webp','images/trees/trees/kokum/small/2.webp','images/trees/trees/kokum/small/3.webp','images/trees/trees/kokum/small/4.webp'],
                'large': ['images/trees/trees/kokum/1.webp','images/trees/trees/kokum/2.webp','images/trees/trees/kokum/3.webp','images/trees/trees/kokum/4.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section11',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },                  {
                'title': 'මී ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Madhuca Indica J.F.Gmel <br>\
කුලය : SAPOTACEAE  <br>\
ද්‍රවිඩ නාම : ඉලුප්පු, ඉලුප්පී<br>\
හිංදි නාම : මහුහ<br>\
බෙංගාලි නාම : මහුයා, මඋල, මෞල<br>\
ඉංග්‍රීසි නාම : Indian Butter tree<br>\
සංස්කෘත නාම : මධූක, ගුඩපුෂ්ප, මධුස්‍රාව, මධුපුෂ්ප, වානප්‍රස්ථ, මධුස්ඨීල, අටවිමධූක, ඩෝලාඵල, ගරුඩපූ, ලොධ්‍රපුෂ්ප, මාධව, මහාද්‍රැම, රොධ්‍රපුෂ්ප ',
                'thumbnail': ['images/trees/trees/mee/small/1.webp','images/trees/trees/mee/small/2.webp','images/trees/trees/mee/small/3.webp'],
                'large': ['images/trees/trees/mee/1.webp','images/trees/trees/mee/2.webp','images/trees/trees/mee/3.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section10',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },
                                                                    {
                'title': 'මහරුක්අත්තන ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Alstonia schoaris(L.) R. Br. <br>\
කුලය : APOCYNACEAE<br>\
ද්‍රවිඩ නාම : එලිලයිප් පලායි, මුක්න්බලායි වෙඩිරාසි<br>\
හිංදි නාම : ඡතිවන, සතෞනා, ෂතවන, ඡාතියුම් <br>\
බෙංගාලි නාම : ඡාතිම <br>\
ඉංග්‍රීසි නාම : Dita Bark, Devils tree<br>\
සංස්කෘත නාම : සප්තපර්ණී, ඡත්‍රපත්‍ර',
                'thumbnail': ['images/trees/trees/maharukkathana/small/1.webp','images/trees/trees/maharukkathana/small/2.webp','images/trees/trees/maharukkathana/small/3.webp'],
                'large': ['images/trees/trees/maharukkathana/1.webp','images/trees/trees/maharukkathana/2.webp','images/trees/trees/maharukkathana/3.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section11',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },
                                         {
                'title': 'අරළු ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Terminalia Chebula Rets <br>\
කුලය : COMBRETACEAE <br>\
ද්‍රවිඩ නාම : කඩුක්කායි<br>\
හිංදි නාම : හරීර්, හරාර්, හර්රේ<br>\
ඉංග්‍රීසි නාම : Chebulic, my robalan, Ink nut<br>\
සංස්කෘත නාම : හරීතකී, අභයා',
                'thumbnail': ['images/trees/trees/aralu/small/1.webp','images/trees/trees/aralu/small/2.webp'],
                'large': ['images/trees/trees/aralu/1.webp','images/trees/trees/aralu/2.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section11',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            }, {
                'title': 'කරාඹුනැටි ශාකය (ලමඟ)',
                'description': '\
විද්‍යාත්මක නාමය : Syzygium aromaticum (L.) Merr. & Perry. <br>\
කුලය : MYRTACEAE  <br>\
සිංහල නාම: කරාබු, කරාබුනැටි <br>\
ද්‍රවිඩ, බෙංගාලි නාම : කිරාම්පු<br>\
හිංදි නාම : ලෞංග, ලවුංග්  <br>\
ඉංග්‍රීසි නාම : Clove<br>\
සංස්කෘත නාම : ලවංග, ශ්‍රීප්‍රසූන, වාරිජ, දේවකුසුම, ශ්‍රීපුෂ්ප, චන්දනපුෂ්ප ',
                'thumbnail': ['images/trees/trees/karambunati/small/1.webp','images/trees/trees/karambunati/small/2.webp','images/trees/trees/karambunati/small/3.webp','images/trees/trees/karambunati/small/4.webp'],
                'large': ['images/trees/trees/karambunati/1.webp','images/trees/trees/karambunati/2.webp','images/trees/trees/karambunati/3.webp','images/trees/trees/karambunati/4.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section12',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },
                                         {
                'title': 'අගිල් ශාකය (කළුවැල්)',
                'description': '\
විද්‍යාත්මක නාමය : Aquillaria malaccensis Lam.<br>\
කුලය : THYMELAEACEAE<br>\
සිංහල නාම: කළු අගිල් <br>\
ද්‍රවිඩ නාම : අගලාචන්ද, අගර්, අගිලි චන්දනම්<br>\
හිංදි නාම : අගර් <br>\
බෙංගාලි නාම : අලරු, අගරු <br>\
ඉංග්‍රීසි නාම : Aloe Wood, Agar Wood, Eagle Wood',
                'thumbnail': ['images/trees/trees/agil/small/1.webp','images/trees/trees/agil/small/2.webp','images/trees/trees/agil/small/3.webp'],
                'large': ['images/trees/trees/agil/1.webp','images/trees/trees/agil/2.webp','images/trees/trees/agil/3.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section12',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },
                                                               {
                'title': 'අඟුණු ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Alangium salviifolium (L.f.) Wangerin<br>\
කුලය : CORNACEAE (ALAGIACEAE) <br>\
ද්‍රවිඩ නාම : අලංගි, ඒලාඕගි<br>\
ඉංග්‍රීසි නාම : Alangy, Sage-Leaved Alangium <br>\
සංස්කෘත නාම : අංකෝට, අංකෝල ',
                'thumbnail': ['images/trees/trees/angunu/small/1.webp','images/trees/trees/angunu/small/2.webp','images/trees/trees/angunu/small/3.webp','images/trees/trees/angunu/small/4.webp','images/trees/trees/angunu/small/5.webp','images/trees/trees/angunu/small/6.webp','images/trees/trees/angunu/small/7.webp'],
                'large': ['images/trees/trees/angunu/1.webp','images/trees/trees/angunu/2.webp','images/trees/trees/angunu/3.webp','images/trees/trees/angunu/4.webp','images/trees/trees/angunu/5.webp','images/trees/trees/angunu/6.webp','images/trees/trees/angunu/7.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section13',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },{
                'title': 'අඹ ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Mangifera indica L. <br>\
කුලය : ANACARDIACEAE  <br>\
පාලි නාම : අම්බ <br>\
ද්‍රවිඩ නාම : මාමරම්<br>\
සංස්කෘත නාම : ආම්‍ර ',
                'thumbnail': ['images/trees/trees/amba/small/1.webp', 'images/trees/trees/amba/small/2.webp', 'images/trees/trees/amba/small/3.webp'],
                'large':
                                         ['images/trees/trees/amba/1.webp',
'images/trees/trees/amba/2.webp',
'images/trees/trees/amba/3.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section14',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },{
                'title': 'දිවුල් ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Limonia acidissima L.  <br>\
කුලය : RUTACEAE   <br>\
ද්‍රවිඩ නාම : විලා, විලට්ටි, විලකපිතම්<br>\
හිංදි නාම : කයිනා, කවන්    <br>\
බෙංගාලි නාම : කයෙන් බේල් <br>\
ඉංග්‍රීසි නාම : Wood apple, Elephant apple <br>\
සංස්කෘත නාම : කඵීත්ත ',
                'thumbnail': ['images/trees/trees/diwul/small/1.webp', 'images/trees/trees/diwul/small/2.webp', 'images/trees/trees/diwul/small/3.webp'],
                'large':
                                         ['images/trees/trees/diwul/1.webp',
'images/trees/trees/diwul/2.webp',
'images/trees/trees/diwul/3.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section16',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },{
                'title': 'දඹ ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : syzygium malaccensis  <br>\
කුලය : MYRTACEAE',
                'thumbnail': ['images/trees/trees/damba/small/1.webp', 'images/trees/trees/damba/small/2.webp'
                                         ],
                'large':
                                         ['images/trees/trees/damba/1.webp',
'images/trees/trees/damba/2.webp',
                                         ],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section16',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },{
                'title': 'උගුරැස්ස ශාකය (බොරලුදමුණු)',
                'description': '\
විද්‍යාත්මක නාමය : Flacourtia indica Merr.  <br>\
කුලය : FLACOURTIACEAE   <br>\
ද්‍රවිඩ නාම : කටුකාලී, කරුමුරුක්කායි<br>\
හිංදි නාම : කන්ඨාය<br>\
බෙංගාලි නාම : බෛංචි <br>\
සංස්කෘත නාම : විකාන්ත, ස්වාදුකණ්ටක, කණ්ටකී ',
                'thumbnail': ['images/trees/trees/ugurassa/small/1.webp',
                                         'images/trees/trees/ugurassa/small/2.webp',
                                         'images/trees/trees/ugurassa/small/3.webp'
                                         ],
                'large':
                                         ['images/trees/trees/ugurassa/1.webp',
'images/trees/trees/ugurassa/2.webp',
'images/trees/trees/ugurassa/3.webp',
                                         ],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section17',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },{
                'title': 'නාරං ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Citrus medica <br>\
කුලය : RUTACEAE  <br>\
ඉංග්‍රීසි නාම : Citron',
                'thumbnail': ['images/trees/trees/naran/small/1.webp',
                                         'images/trees/trees/naran/small/2.webp',
                                         'images/trees/trees/naran/small/3.webp'
                                         ],
                'large':
                                         ['images/trees/trees/naran/1.webp',
'images/trees/trees/naran/2.webp',
'images/trees/trees/naran/3.webp',
                                         ],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section17',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },{
                'title': 'කොස් ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Artocarpus heterophyllus Lam. <br>\
කුලය : MORACEAE  <br>\
සිංහල නාම : පනා, හෙරළිය <br>\
ද්‍රවිඩ නාම : පිලාමරම්, පිලාකාය<br>\
ඉංග්‍රීසි නාම : Jak fruit Tree <br>\
සංස්කෘත නාම : පනස ',
                'thumbnail': ['images/trees/trees/kos/small/1.webp',
                                         'images/trees/trees/kos/small/2.webp',
                                         'images/trees/trees/kos/small/3.webp'
                                         ],
                'large':
                                         ['images/trees/trees/kos/1.webp',
'images/trees/trees/kos/2.webp',
'images/trees/trees/kos/3.webp',
                                         ],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section18',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },{
                'title': 'කෙසෙල් ශාකය',
                'description': '',
                'thumbnail': ['images/trees/trees/kesel/small/1.webp',
                                         'images/trees/trees/kesel/small/2.webp',
                                         'images/trees/trees/kesel/small/3.webp'
                                         ],
                'large':
                                         ['images/trees/trees/kesel/1.webp',
'images/trees/trees/kesel/2.webp',
'images/trees/trees/kesel/3.webp',
                                         ],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section19',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },{
                'title': 'පොල් ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Cocos Nucifere Linn  <br>\
කුලය : PALMACEAE  <br>\
ද්‍රවිඩ නාම : තෙන්නායි, තෙන්නාමරම්<br>\
හිංදි නාම : නාරියල්  <br>\
බෙංගාලි නාම : නාරිකේල <br>\
ඉංග්‍රීසි නාම : coconut palm',
                'thumbnail': ['images/trees/trees/pol/small/1.webp',
                                         'images/trees/trees/pol/small/2.webp',
                                         'images/trees/trees/pol/small/3.webp'
                                         ],
                'large':
                                         ['images/trees/trees/pol/1.webp',
'images/trees/trees/pol/2.webp',
'images/trees/trees/pol/3.webp',
                                         ],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section21',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },
                                         {
                'title': 'තැඹිලි ශාකය',
                'description': '\
ඉංග්‍රීසි නාම : King coconut',
                'thumbnail': ['images/trees/trees/tambili/small/1.webp',
                                         'images/trees/trees/tambili/small/2.webp'
                                         ],
                'large':
                                         ['images/trees/trees/tambili/1.webp',
'images/trees/trees/tambili/2.webp'
                                         ],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section22',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },                      {
                'title': 'තල් ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Borassus flabellifer Linn.   <br>\
කුලය : PALMAE  <br>\
ද්‍රවිඩ නාම : අන්බන්නයි, පනායි<br>\
හිංදි නාම : ටාල්ටාර්, තාල්, තාරී, තාඩා  <br>\
බුරුම නාම : ටාන් <br>\
ඉංග්‍රීසි නාම : Palmyra Palm, Desert Palm  <br>\
සංස්කෘත නාම : තාල, තඩා, ප්‍රත්‍රි, මධුරස, විරසු, ගජබාක්ෂි ',
                'thumbnail': ['images/trees/trees/thal/small/1.webp',
                                         'images/trees/trees/thal/small/2.webp',
                                         'images/trees/trees/thal/small/3.webp'
                                         ],
                'large':
                                         ['images/trees/trees/thal/1.webp',
'images/trees/trees/thal/2.webp',                                         'images/trees/trees/thal/3.webp'

                                         ],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section22',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },
                                                           {
                'title': 'පුවක් ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Areca Cathechu Linn   <br>\
කුලය : PALMAE  <br>\
ද්‍රවිඩ නාම : පාක්කු <br>\
හිංදි, බෙංගාලි නාම : සුපාරි  <br>\
ඉංග්‍රීසි නාම : Betel Nut <br>\
සංස්කෘත නාම : ගුවාක, පූගී, ක්‍රමුක, දීර්ඝපාදප, වල්කතරු ',
                'thumbnail': ['images/trees/trees/puwak/small/1.webp',
                                         'images/trees/trees/puwak/small/2.webp',
                                         'images/trees/trees/puwak/small/3.webp'
                                         ],
                'large':
                                         ['images/trees/trees/puwak/1.webp',
'images/trees/trees/puwak/2.webp',                                         'images/trees/trees/puwak/3.webp'

                                         ],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section24',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },                                     {
                'title': 'කිතුල් ශාකය (හින්තාල)',
                'description': '\
විද්‍යාත්මක නාමය : Caryota urens L. <br>\
කුලය : PALMAE  <br>\
ද්‍රවිඩ නාම : තිප්පිලිපන්, කොන්ඩපත්<br>\
හිංදි නාම : හින්තාල  <br>\
බෙංගාලි නාම : හේංතාල <br>\
ඉංග්‍රීසි නාම : Toddy palm, Jaggery palm <br>\
සංස්කෘත නාම : හින්තාල ',
                'thumbnail': ['images/trees/trees/kithul/small/1.webp',
                                         'images/trees/trees/kithul/small/2.webp',
                                         'images/trees/trees/kithul/small/3.webp'
                                         ],
                'large':
                                         ['images/trees/trees/kithul/1.webp',
'images/trees/trees/kithul/2.webp',                                         'images/trees/trees/kithul/3.webp'

                                         ],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section25',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },
                                                                            {
                'title': 'කපු ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Gossypium Herbaceum Linn<br>\
කුලය : MALVACEAE  <br>\
ද්‍රවිඩ නාම : පර්ති, පරුති<br>\
හිංදි නාම : කපාස, මානවාං  <br>\
බෙංගාලි නාම : කාර්පාස <br>\
සංස්කෘත නාම : කාර්පාස, කාර්පාසී ',
                'thumbnail': ['images/trees/trees/kapu/small/1.webp','images/trees/trees/kapu/small/2.webp','images/trees/trees/kapu/small/3.webp','images/trees/trees/kapu/small/4.webp'
                                         ],
                'large':
                                         ['images/trees/trees/kapu/1.webp','images/trees/trees/kapu/2.webp' ,'images/trees/trees/kapu/3.webp' ,'images/trees/trees/kapu/4.webp'
                                         ],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section25',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },                                   {
                'title': 'කපුකිනිස්ස ශාකය (තකුල්)',
                'description': '\
විද්‍යාත්මක නාමය : Abelmoschus moschatus Medik.<br>\
කුලය : MALVACEAE<br>\
ද්‍රවිඩ නාම : වෙත්තිලායින් කස්තුරි, වෙන්ඩයික්කායවිරාය්<br>\
හිංදි නාම : ලතාකස්තුරි, මූශ්කදානා  <br>\
බෙංගාලි නාම : ලතාකස්තුරි, මුශක්දානා, කාලකස්තුරි <br>\
ඉංග්‍රීසි නාම : Mushk Mellow<br>\
සංස්කෘත නාම : ලතා කස්තුරිකා, කටුකකාලකස්තුරි ',
                'thumbnail': ['images/trees/trees/kapunikus/small/1.webp',
                                         'images/trees/trees/kapunikus/small/2.webp',
                                         'images/trees/trees/kapunikus/small/3.webp',
                                         'images/trees/trees/kapunikus/small/4.webp'
                                         ],
                'large':
                                         ['images/trees/trees/kapunikus/1.webp',
'images/trees/trees/kapunikus/2.webp',                                         'images/trees/trees/kapunikus/3.webp',                                         'images/trees/trees/kapunikus/4.webp'

                                         ],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section26',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },                                {
                'title': 'වැටකේ ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Panadanus Tectorius Soland Ex Parkinson <br>\
කුලය : PANDANACEAE  <br>\
ද්‍රවිඩ නාම : ජවනාන්වේදී, තලම්වේදී<br>\
හිංදි නාම : කේවරා, කේතකී<br>\
බෙංගාලි නාම : කේයා, කේයාඵුලේර්, ගාර්<br>\
ඉංග්‍රීසි නාම : Screw Pine, fragrant screw Pine',
                'thumbnail': ['images/trees/trees/watake/small/1.webp'
                                         ],
                'large':
                                         ['images/trees/trees/watake/1.webp' ],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section26',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },                              {
                'title': 'කඩොලාන ශාකය <br>Rhizophora apiculata ',
                'description': '\
විද්‍යාත්මක නාමය : Rhizophora apiculata <br>\
කුලය : RHIZOPHORACEAE',
                'thumbnail': ['images/trees/trees/kadolana/Rhizophora_apiculata/small/1.webp',
                              'images/trees/trees/kadolana/Rhizophora_apiculata/small/2.webp',
                              'images/trees/trees/kadolana/Rhizophora_apiculata/small/3.webp'
                                         ],
                'large':
                            ['images/trees/trees/kadolana/Rhizophora_apiculata/1.webp',
                             'images/trees/trees/kadolana/Rhizophora_apiculata/2.webp' ,
                             'images/trees/trees/kadolana/Rhizophora_apiculata/3.webp' ],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section27',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },
                                                                   {
                'title': 'කඩොලාන ශාකය <br>Rhizophora mucronata ',
                'description': '\
විද්‍යාත්මක නාමය : Rhizophora mucronata <br>\
කුලය : RHIZOPHORACEAE',
                'thumbnail': ['images/trees/trees/kadolana/Rhizophora_mucronata/small/1.webp',
                              'images/trees/trees/kadolana/Rhizophora_mucronata/small/2.webp'
                                         ],
                'large': [   'images/trees/trees/kadolana/Rhizophora_mucronata/1.webp',
                             'images/trees/trees/kadolana/Rhizophora_mucronata/2.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section27',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },{
                'title': 'උණ ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Bambusa Arundinaceae Willed <br>\
කුලය : GRAMINEAE  <br>\
ද්‍රවිඩ නාම : මංගල්<br>\
හිංදි නාම : බාංශ්  <br>\
බෙංගාලි නාම : බාංශ් <br>\
ඉංග්‍රීසි නාම : Bamboo<br>\
සංස්කෘත නාම : වංශ ',
                'thumbnail': ['images/trees/trees/una/small/1.webp'
                                         ],
                'large':
                                         ['images/trees/trees/una/1.webp'

                                         ],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section27',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },                              {
                'title': 'උක් ශාකය',
                'description': '\
විද්‍යාත්මක නාමය : Saccharum officinarum L <br>\
කුලය : GRAMINEAE  <br>\
ද්‍රවිඩ නාම : කරුම්බු<br>\
හිංදි නාම : ගන්නා, ඊබ්  <br>\
බෙංගාලි නාම : ආක්, ඉක්ෂු <br>\
සංස්කෘත නාම : ඉක්ෂු, දීර්ඝච්ඡද, භූරීරස, බහුරස, අභිපත්‍ර, ගූඩමූල, මධුතෘණ',
                'thumbnail': ['images/trees/trees/uk/small/1.webp',
                                         'images/trees/trees/uk/small/2.webp',
                                         'images/trees/trees/uk/small/3.webp',
                                         'images/trees/trees/uk/small/4.webp'
                                         ],
                'large':
                                         ['images/trees/trees/uk/1.webp',
'images/trees/trees/uk/2.webp',                                         'images/trees/trees/uk/3.webp',                                         'images/trees/trees/uk/4.webp'

                                         ],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section28',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },{
                'title': 'තෘණ ශාකය <br><h3> කුසතණ</h3>',
                'description': '\
විද්‍යාත්මක නාමය : Digitaria ciliarisn (Rets) Koel <br>\
කුලය : GRAMINOEAE   <br>\
හිංදි නාම : කුශා, ඩාව <br>\
බෙංගාලි නාම : දර්භී, කුශ <br>\
ඉංග්‍රීසි නාම : Sacred Kusa Grass  <br>\
සංස්කෘත නාම : මෘදු දර්භී, කුශ, සූවිමුඛ, පුණ්‍යතෘණ, සූව්‍යග්‍ර, යඥභූෂණ',
                'thumbnail': ['images/trees/trees/kusathana/small/1.webp',
                                         'images/trees/trees/kusathana/small/2.webp',
                                         'images/trees/trees/kusathana/small/3.webp'                                                ],
                'large':
                                         ['images/trees/trees/kusathana/1.webp',
'images/trees/trees/kusathana/2.webp',                                         'images/trees/trees/kusathana/3.webp' ],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section31',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },  {
                'title': 'තෘණ ශාකය <br><h3> ඊතණ</h3>',
                'description': '\
විද්‍යාත්මක නාමය : Andropogon contortus Roem & Schult.<br>\
කුලය : GRAMINEAE  <br>\
ද්‍රවිඩ නාම : අරුංගම්පිල්ලු<br>\
හිංදි නාම : දුබ්, දුර්වා, දුබගා, කාලිඝාස්, රාමඝාස්  <br>\
වංග නාම  : දුබලා, දුබ, දුර්වා <br>\
ඉංග්‍රීසි නාම : Huriallee Grass, Conch Grass <br>\
සංස්කෘත නාම : හරියාලු',
                'thumbnail': ['images/trees/trees/ethana/small/1.webp',
                                         'images/trees/trees/ethana/small/2.webp'                                                ],
                'large':
                                         ['images/trees/trees/ethana/1.webp',
'images/trees/trees/ethana/2.webp' ],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Trees.html#section31',
                    'new_window': false
                }],
                'tags': ['ශාක වර්ග']
            },
            {
                'title': 'පුහුල් වැල්',
                'description': '\
විද්‍යාත්මක නාමය: Banincasa Hispida Thunb.<br>\
කුලය : CUCUBITACEAE<br>\
ද්‍රවිඩ නාම : කල්‍යාණපුසිතී, පුශතිකායි <br>\
හිංදි නාම : පෙඨා, හතුආ, කෝංහරා <br>\
බෙංගාලි නාම : ජාංකුම්රා, වාල්කුම්රා <br>\
ඉංග්‍රීසි නාම : White pumbkin, White Gourd Melon<br>\
සංස්කෘත නාම : කුෂ්මාණ්ඩ, කුෂ්මාණ්ඩක  ',
                'thumbnail': ['images/trees/creepers/Puhul/small/1.webp', 'images/trees/creepers/Puhul/small/2.webp', 'images/trees/creepers/Puhul/small/3.webp', 'images/trees/creepers/Puhul/small/4.webp', 'images/trees/creepers/Puhul/small/5.webp', 'images/trees/creepers/Puhul/small/6.webp', 'images/trees/creepers/Puhul/small/7.webp', 'images/trees/creepers/Puhul/small/8.webp'],
                'large': ['images/trees/creepers/Puhul/1.webp', 'images/trees/creepers/Puhul/2.webp', 'images/trees/creepers/Puhul/3.webp', 'images/trees/creepers/Puhul/4.webp', 'images/trees/creepers/Puhul/5.webp', 'images/trees/creepers/Puhul/6.webp', 'images/trees/creepers/Puhul/7.webp', 'images/trees/creepers/Puhul/8.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Creepers.html#section2',
                    'new_window': false
                }],
                'tags': ['වැල් වර්ග']
            }, {
                'title': 'කැකිරි',
                'description': 'විද්‍යාත්මක නාමය : Cucumis Melo Linn.<br> කුලය : CUCURBITACEAE<br> ද්‍රවිඩ නාම : වේලපම් <br>හිංදි නාම : කක්රි <br> බෙංගාලි නාම : කාංකුර්, කාක්රි<br> ඉංග්‍රීසි නාම : Cucumber <br> සංස්කෘත නාම : කර්කටී, ඵල්වාරු, උර්වාරු ',
                'thumbnail': ['images/trees/creepers/Kakiri/small/1.webp', 'images/trees/creepers/Kakiri/small/2.webp'],
                'large': ['images/trees/creepers/Kakiri/1.webp', 'images/trees/creepers/Kakiri/2.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Creepers.html#section3',
                    'new_window': false
                }],
                'tags': ['වැල් වර්ග']
            }, {
                'title': 'ලබු වැල්',
                'description': '',
                'thumbnail': ['images/trees/creepers/Labu/small/1.webp', 'images/trees/creepers/Labu/small/2.webp', 'images/trees/creepers/Labu/small/3.webp'],
                'large': ['images/trees/creepers/Labu/1.webp', 'images/trees/creepers/Labu/2.webp', 'images/trees/creepers/Labu/3.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Creepers.html#section3',
                    'new_window': false
                }],
                'tags': ['වැල් වර්ග']
            },

            {
                'title': 'වැල්මී',
                'description': 'විද්‍යාත්මක නාමය:Glycyrrhiza Glabra Linn.<br> කුලය : LEGUMINOSAE<br>සිංහල නාම: යෂධිමධු, මධුයෂ්ටි, මධුවල්ලි<br>ද්‍රවිඩ නාම : අධිමධුරම්, අතිමධුරම්, අදිමදුරම් <br> හිංදි නාම : මුලේධී, මුල්හටී <br>බෙංගාලි නාම : යෂ්ඨිමධු<br>ඉංග්‍රීසි නාම : Liquorice ',
                'thumbnail': ['images/trees/creepers/Walmee/small/1.webp', 'images/trees/creepers/Walmee/small/2.webp', 'images/trees/creepers/Walmee/small/3.webp'],
                'large': ['images/trees/creepers/Walmee/1.webp', 'images/trees/creepers/Walmee/2.webp', 'images/trees/creepers/Walmee/3.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Creepers.html#section5',
                    'new_window': false
                }],
                'tags': ['වැල් වර්ග']
            }, {
                'title': 'බුලත්',
                'description': 'විද්‍යාත්මක නාමය : Piper betle L. <br>කුලය : PIPERACEAE <br>ද්‍රවිඩ නාම : වෙත්තිලෙ <br>හිංදි නාම : පාන්, නාගරවේල් <br>බෙංගාලි නාම : පාත් <br>ඉංග්‍රීසි නාම : Betal',
                'thumbnail': ['images/trees/creepers/Bulath/small/1.webp', 'images/trees/creepers/Bulath/small/2.webp', 'images/trees/creepers/Bulath/small/3.webp'],
                'large': ['images/trees/creepers/Bulath/1.webp', 'images/trees/creepers/Bulath/2.webp', 'images/trees/creepers/Bulath/3.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Creepers.html#section6',
                    'new_window': false
                }],
                'tags': ['වැල් වර්ග']
            }, {
                'title': 'ගම්මිරිස්',
                'description': 'විද්‍යාත්මක නාමය : Piper Nigrum Linn <br>කුලය : PIPERACEAE <br>ද්‍රවිඩ නාම : මිලාගු, මොලගු <br>හිංදි නාම : කාලිමිර්ච්, ගෝලමිර්ච්, මරිච <br>බෙංගාලි නාම : ගොල්මරිච <br>ඉංග්‍රීසි නාම : Black pepper',
                'thumbnail': ['images/trees/creepers/Gammiris/small/1.webp', 'images/trees/creepers/Gammiris/small/2.webp', 'images/trees/creepers/Gammiris/small/3.webp'],
                'large': ['images/trees/creepers/Gammiris/1.webp', 'images/trees/creepers/Gammiris/2.webp', 'images/trees/creepers/Gammiris/3.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Creepers.html#section8',
                    'new_window': false
                }],
                'tags': ['වැල් වර්ග']
            }, {
                'title': 'තිප්පිලි',
                'description': 'විද්‍යාත්මක නාමය : Piper Longum Linn. <br>කුලය : PIPERACEAE <br>ද්‍රවිඩ නාම : තිපිල් <br>හිංදි නාම : පීපල්, පීපර් <br>බෙංගාලි නාම : පිපුල් <br>ඉංග්‍රීසි නාම : Long Peper <br>සංස්කෘත නාම : පිප්පලි, මාගධි, කෘෂ්ණා ',
                'thumbnail': ['images/trees/creepers/Thippili/small/1.webp', 'images/trees/creepers/Thippili/small/2.webp', 'images/trees/creepers/Thippili/small/3.webp'],
                'large': ['images/trees/creepers/Thippili/1.webp', 'images/trees/creepers/Thippili/2.webp', 'images/trees/creepers/Thippili/3.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Creepers.html#section8',
                    'new_window': false
                }],
                'tags': ['වැල් වර්ග']
            }, {
                'title': 'මිදි',
                'description': 'විද්‍යාත්මක නාමය : Premna integrfolia <br>කුලය :  VERBENACEAE <br>ද්‍රවිඩ නාම : මුන්නායි, පශුමුන්නායි<br>හිංදි නාම : අරතී , ගණියාරි, අගේථු<br>බෙංගාලි නාම : ගණියාරි, අග්ගාස්ථ, භූතභෛරව <br>ඉංග්‍රීසි නාම : Grape<br>සංස්කෘත නාම : අග්තිමන්ථ, ජයා',
                'thumbnail': ['images/trees/creepers/Midi/small/1.webp', 'images/trees/creepers/Midi/small/2.webp', 'images/trees/creepers/Midi/small/3.webp'],
                'large': ['images/trees/creepers/Midi/1.webp', 'images/trees/creepers/Midi/2.webp', 'images/trees/creepers/Midi/3.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Creepers.html#section9',
                    'new_window': false
                }],
                'tags': ['වැල් වර්ග']
            },




                                          {
                'title': 'තණ සහල්',
                'description': '\
විද්‍යාත්මක නාමය : Setaria Italica Beauv.<br>\
කුලය : GRAMINEAE<br>\
ද්‍රවිඩ නාම : නේල්ලායි <br>\
හිංදි නාම : කාගුන  <br>\
බෙංගාලි නාම : කංගු  <br>\
ඉංග්‍රීසි නාම : The Indian Millet<br>\
සංස්කෘත නාම : කංගු',
                'thumbnail': ['images/trees/growingcorn/thanasaal/small/1.webp','images/trees/growingcorn/thanasaal/small/2.webp','images/trees/growingcorn/thanasaal/small/3.webp','images/trees/growingcorn/thanasaal/small/4.webp'],
                'large': ['images/trees/growingcorn/thanasaal/1.webp','images/trees/growingcorn/thanasaal/2.webp','images/trees/growingcorn/thanasaal/3.webp','images/trees/growingcorn/thanasaal/4.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Growingcorn.html#section5',
                    'new_window': false
                }],
                'tags': ['කෘෂිකාර්මික ශාක']
            },
                                         {
                'title': 'සුවඳහැල් සහල්',
                'description': '\
විද්‍යාත්මක නාමය : Oryza sativa, Linn.<br>\
කුලය : GRAMINEAE <br>\
ද්‍රවිඩ නාම : අරිසි <br>\
හිංදි නාම : චාවල්, ධාන්, ශාලිධාන්  <br>\
බෙංගාලි නාම : ශාලිධන්‍ය, චාවල්ධාන්  <br>\
සංස්කෘත නාම : ශාලී, වී්‍රහී',
                'thumbnail': ['images/trees/growingcorn/suwandal/small/1.webp','images/trees/growingcorn/suwandal/small/2.webp','images/trees/growingcorn/suwandal/small/3.webp'],
                'large': ['images/trees/growingcorn/suwandal/1.webp','images/trees/growingcorn/suwandal/2.webp','images/trees/growingcorn/suwandal/3.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Growingcorn.html#section6',
                    'new_window': false
                }],
                'tags': ['කෘෂිකාර්මික ශාක']
            },


                                             {
                'title': 'මා වී',
                'description': '',
                'thumbnail': ['images/trees/growingcorn/maawee/small/1.webp','images/trees/growingcorn/maawee/small/2.webp','images/trees/growingcorn/maawee/small/3.webp','images/trees/growingcorn/maawee/small/4.webp','images/trees/growingcorn/maawee/small/5.webp'],
                'large': ['images/trees/growingcorn/maawee/1.webp','images/trees/growingcorn/maawee/2.webp','images/trees/growingcorn/maawee/3.webp','images/trees/growingcorn/maawee/4.webp','images/trees/growingcorn/maawee/5.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Growingcorn.html#section7',
                    'new_window': false
                }],
                'tags': ['කෘෂිකාර්මික ශාක']
            },
                                         {
                'title': 'උඳු',
                'description':'\
විද්‍යාත්මක නාමය : Phaseolus Mungo Linn. or Vigna mungo (L.) Hepper<br>\
කුලය : LEGUMINOSAE  <br>\
ද්‍රවිඩ නාම : උලුඳු <br>\
හිංදි නාම : උරිද්, උර්ද්<br>\
බෙංගාලි නාම : මාෂකලාය<br>\
ඉංග්‍රීසි නාම : Vigna mungo, black gram, mungo bean <br>\
සංස්කෘත නාම : මාෂ<br>\
“Vigna mungo,” Wikipedia, the free encyclopedia. 27-Aug-2015.',
                'thumbnail': ['images/trees/growingcorn/undu/small/1.webp','images/trees/growingcorn/undu/small/2.webp','images/trees/growingcorn/undu/small/3.webp'],
                'large': ['images/trees/growingcorn/undu/1.webp','images/trees/growingcorn/undu/2.webp','images/trees/growingcorn/undu/3.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Growingcorn.html#section8',
                    'new_window': false
                }],
                'tags': ['කෘෂිකාර්මික ශාක']
            },
                                         {
                'title': 'තල',
                'description':'\
විද්‍යාත්මක නාමය : Seasamum Indicum Linn. <br>\
කුලය : PEDALIACEAE  <br>\
ද්‍රවිඩ නාම : නල්ලෙන්නෙ<br>\
හින්දි, බෙංගාලි, මරාඨි, ගුජරාත්, සංස්කෘත  නාම : තිල  <br>\
ඉංග්‍රීසි නාම : Seasamum',
                'thumbnail': ['images/trees/growingcorn/thala/small/1.webp','images/trees/growingcorn/thala/small/2.webp','images/trees/growingcorn/thala/small/3.webp'],
                'large': ['images/trees/growingcorn/thala/1.webp','images/trees/growingcorn/thala/2.webp','images/trees/growingcorn/thala/3.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Growingcorn.html#section9',
                    'new_window': false
                }],
                'tags': ['කෘෂිකාර්මික ශාක']
            },

                                         {
                'title': 'අබ',
                'description':'\
විද්‍යාත්මක නාමය : Brassica juncea (L.) Czern <br>\
කුලය : CRUCIFERAE  <br>\
සිංහල නාම: අබ, ඵල අබ <br>\
ද්‍රවිඩ නාම : නීලම්, කඩුග<br>\
ඉංග්‍රීසි නාම : Indian mustard<br>\
සංස්කෘත නාම : සිද්ධාර්ථ ',
                'thumbnail': ['images/trees/growingcorn/aba/small/1.webp','images/trees/growingcorn/aba/small/2.webp','images/trees/growingcorn/aba/small/3.webp','images/trees/growingcorn/aba/small/4.webp','images/trees/growingcorn/aba/small/5.webp'],
                'large': ['images/trees/growingcorn/aba/1.webp','images/trees/growingcorn/aba/2.webp','images/trees/growingcorn/aba/3.webp','images/trees/growingcorn/aba/4.webp','images/trees/growingcorn/aba/5.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Growingcorn.html#section10',
                    'new_window': false
                }],
                'tags': ['කෘෂිකාර්මික ශාක']
            },
                                            {
                'title': 'ඉඟුරු (හිඟුරු)',
                'description':'\
විද්‍යාත්මක නාමය : Zingiber officinale Roscoe.<br>\
කුලය : ZINGIBERACEAE<br>\
සිංහල නාම: අමුවෙන් ඇති විට ‘ඉඟුරු’, වියළි ආකාරයෙන් ඇති වට ‘සිද්ධිඟුරු’<br>\
ද්‍රවිඩ නාම : ශුක්කු<br>\
ඉංග්‍රීසි නාම : Ginger <br>\
සංස්කෘත නාම : නාගර',
                'thumbnail': ['images/trees/growingcorn/inguru/small/1.webp','images/trees/growingcorn/inguru/small/2.webp','images/trees/growingcorn/inguru/small/3.webp'],
                'large': ['images/trees/growingcorn/inguru/1.webp','images/trees/growingcorn/inguru/2.webp','images/trees/growingcorn/inguru/3.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Growingcorn.html#section13',
                    'new_window': false
                }],
                'tags': ['කෘෂිකාර්මික ශාක']
            },
                                                               {
                'title': 'මිරිස්',
                'description':'\
විද්‍යාත්මක නාමය : Capsicum annuum L.<br>\
කුලය : SOLANACEAE',
                'thumbnail': ['images/trees/growingcorn/miris/small/1.webp','images/trees/growingcorn/miris/small/2.webp','images/trees/growingcorn/miris/small/3.webp'],
                'large': ['images/trees/growingcorn/miris/1.webp','images/trees/growingcorn/miris/2.webp','images/trees/growingcorn/miris/3.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Growingcorn.html#section14',
                    'new_window': false
                }],
                'tags': ['කෘෂිකාර්මික ශාක']
            },

                                                                                      {
                'title': 'දුරු',
                'description':'\
සිංහල නාම: (හඳූනාගත් කිහිපයකි) සුදුදුරු, මහදුරු, කළුදුරු, දෙව්දුරු<br>\
ද්‍රවිඩ නාම : ගොම්ධු, සොහිකිරේ<br>\
හිංදි නාම : බරීසෞංප්, පනමෞරි <br>\
බෙංගාලි නාම : මෞරි, පනමෞරි<br>\
සංස්කෘත නාම : ගාලෙය, ශාලිකාවනජා<br>\
පින්තූර දුරු වර්ග කිහිපයකට අයත්ය - පිලිවෙළින් මාදුරු, සූදුරු, කළුදුරු<br>\
“දුරු වර්ග.” විකිපීඩියා, නිදහස් විශ්වකෝෂය, February 27, 2014.',
                'thumbnail': ['images/trees/growingcorn/duru/small/1.webp','images/trees/growingcorn/duru/small/2.webp','images/trees/growingcorn/duru/small/3.webp'],
                'large': ['images/trees/growingcorn/duru/1.webp','images/trees/growingcorn/duru/2.webp','images/trees/growingcorn/duru/3.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Growingcorn.html#section15',
                    'new_window': false
                }],
                'tags': ['කෘෂිකාර්මික ශාක']
            }, {
                'title': 'නෙළුම්',
                'description': 'විද්‍යාත්මක නාමය : Nelumbo nucifera Gaertn.<br>කුලය : NYMPHAECEAE<br>හිංදි නාම : කමල කන්වල්<br>බෙංගාලි නාම : පද්ම<br>ඉංග්‍රීසි නාම : Lotus, Sacred lotus <br>සංස්කෘත නාම : කමල',
                'thumbnail': ['images/trees/Flowers/Nelum/small/1.webp', 'images/trees/Flowers/Nelum/small/2.webp', 'images/trees/Flowers/Nelum/small/3.webp'],
                'large': ['images/trees/Flowers/Nelum/1.webp', 'images/trees/Flowers/Nelum/2.webp', 'images/trees/Flowers/Nelum/3.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Flowers.html#section4',
                    'new_window': false
                }],
                'tags': ['මල් වර්ග']
            },

            {
                'title': 'මානෙල්',
                'description': 'විද්‍යාත්මක නාමය : Nymphaea nouchali Burm.f. <br>කුලය : NYMPHAEACEAE <br>සිංහල නාම: ඉඳුවර, නිලුපුල් <br>ද්‍රවිඩ නාම : වෙල්ලාම්බල්, ඉන්දිරවාවම් <br>ඉංග්‍රීසි නාම : BlueWater Lily, Wate nymph<br>සංස්කෘත නාම : කුමුදු, නීලකමල ',
                'thumbnail': ['images/trees/Flowers/Manel/small/1.webp', 'images/trees/Flowers/Manel/small/2.webp', 'images/trees/Flowers/Manel/small/3.webp'],
                'large': ['images/trees/Flowers/Manel/1.webp', 'images/trees/Flowers/Manel/2.webp', 'images/trees/Flowers/Manel/3.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Flowers.html#section6',
                    'new_window': false
                }],
                'tags': ['මල් වර්ග']
            },

            {
                'title': 'ඕලු',
                'description': '\
විද්‍යාත්මක නාමය : Nymphaea Stellata Willd<br>\
කුලය : NYMPHAEACEAE<br>\
හිංදි නාම : කුඉං<br>\
බෙංගාලි නාම : ශ්වේත සුංදි, ලාල් සුංදි<br>\
ඉංග්‍රීසි නාම : Water lily',
                'thumbnail': ['images/trees/Flowers/Olu/small/1.webp', 'images/trees/Flowers/Olu/small/2.webp'],
                'large': ['images/trees/Flowers/Olu/1.webp', 'images/trees/Flowers/Olu/2.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Flowers.html#section8',
                    'new_window': false
                }],
                'tags': ['මල් වර්ග']
            },


            {
                'title': 'කුමුදු',
                'description': '\
විද්‍යාත්මක නාමය : Nymphoides indica (L.) Kuntze<br>\
කුලය : MENYANTHACEAE<br>\
ද්‍රවිඩ නාම : වෙල්ලම්බල, කොවෙසි, කුආයි <br>\
හිංදි නාම : කුර්ඊ<br>\
වංග නාම  : ශාලුකා<br>\
මලයාලි නාම : කාමෝද<br>\
ගුජරාත් නාම : පොයනු<br>\
ඉංග්‍රීසි නාම : Blue water lily<br>\
සංස්කෘත නාම : කුමුද, උත්ඵල, අසිතොත්පල, ඉන්දීවරී, කන්දොළු, කුමුදු, නීලකම්, උත්ඵල, නීලෝත්ඵල',
                'thumbnail': ['images/trees/Flowers/Kumudu/small/1.webp', 'images/trees/Flowers/Kumudu/small/2.webp'],
                'large': ['images/trees/Flowers/Kumudu/1.webp', 'images/trees/Flowers/Kumudu/2.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Flowers.html#section9',
                    'new_window': false
                }],
                'tags': ['මල් වර්ග']
            },

                                         {
                'title': 'දෑසමන්',
                'description': '\
විද්‍යාත්මක නාමය : Jasminum officinale L.<br>\
කුලය : OLEACEAE<br>\
ද්‍රවිඩ නාම : මිල්ලිගාඉ, පච්ච<br>\
හිංදි නාම : චමේලී <br>\
සකු බසින් : චම්බේලි <br>\
ඉංග්‍රීසි නාම : Jasmine, Spanish jasmine, Common jasmine, Catalonian jasmine',
                'thumbnail': ['images/trees/Flowers/Dasaman/small/1.webp'],
                'large': ['images/trees/Flowers/Dasaman/1.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Flowers.html#section10',
                    'new_window': false
                }],
                'tags': ['මල් වර්ග']
            },                         {
                'title': 'ඉද්ද',
                'description': '\
විද්‍යාත්මක නාමය : Walidda antidyseterica (L.)<br>\
කුලය : APOCYNACEAE <br>\
සිංහල නාම: ඉද්ද, වැල් ඉද්ද, යොහොඹුලතා, මල්ලිකා',
                'thumbnail': ['images/trees/Flowers/Idda/small/1.webp'],
                'large': ['images/trees/Flowers/Idda/1.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Flowers.html#section13',
                    'new_window': false
                }],
                'tags': ['මල් වර්ග']
            },

                                          {
                'title': 'බෝලිද්ද',
                'description': '\
විද්‍යාත්මක නාමය : Jasminum auriculatum vahl<br>\
කුලය : OLEACEAE<br>\
සංස්කෘත නාම : චර්තුලෝ යුථී',
                'thumbnail': ['images/trees/Flowers/Bolidda/small/1.webp'],
                'large': ['images/trees/Flowers/Bolidda/1.webp'],
                'button_list': [{
                    'title': 'පරිච්ජේදය',
                    'url': 'Flowers.html#section13',
                    'new_window': false
                }],
                'tags': ['මල් වර්ග']
            },
        ]
    });
});
