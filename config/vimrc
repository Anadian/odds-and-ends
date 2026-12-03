" #Settings
" ##Essentials
" Disable vi-compatibilty settings
set nocompatible
" Make buffers 'hidden' when inactive so we can change buffer without writing.
set hid
" Automatically reread files from the disk when they've been updated.
set autoread
" Lazy redraw.
"set lazyredraw
" Vim info file?
"set viminfo
" Set the number of lines be always shown when moving the window with j/k.
set scrolloff=4 "so
" ##File types and encoding.
" Use UTF-8 encoding.
scriptencoding utf-8
set encoding=utf8
set encoding=utf-8
"set termencoding=utf-8 " Now gives an error
set fileencoding=utf-8
set fileencodings=ucs-bom,utf-8,big5,gb2312,latin1
" Use Unix as the standard file type, then DOS, then old-school Macintosh.
set ffs=unix,dos,mac
" ##Indentation
set noexpandtab
" Automatically tab to the current indentation when creating a new line.
set autoindent
set smartindent     " indent when
" Make auto indentation 4 spaces in width.
set shiftwidth=4
" Make back space remove 4 spaces??
set softtabstop=4
" Make tabs 4 spaces in width.
set tabstop=4
" Make tabs work more intuitively.
set shiftround
" ##User Inteface
" Default to showing line numbers on the side.
set number
" Disable the '--more--' prompts when executing batch commands or listing things.
set nomore
" Ignore case if search pattern is all lowercase,case-sensitive otherwise.
" set smartcase
" Disable audible error bells.
set noerrorbells
" Diable visual error bells.
set novisualbell
" Show file in title bar.
set title
" Always show cursor position in status bar.
set ruler
" Don't underline the current line.
set nocursorline
" Always show at least 2 status lines.
set laststatus=2
" Always show current mode.
set showmode
" Show command and visual-selection information.
set showcmd
" Disable line wrappng.
"set nowrap
" Allow backspace over any thing while in insert mode.
set backspace=indent,eol,start
" Enable proper mouse support.
"set mouse=a
" Enable proper clipboard support.
"set clipboard=unnamed
" Removing the annoying auto-comment on lines following a commented line.
" "fo format options
autocmd! BufEnter * set fo-=r fo-=o
"autocmd! BufEnter,BufRead *.xml,*.html,*.xhtml,*.CT so stdpath('data') . '/site/pack/
" Show invisible characters.
"set list
" Make keyboard fast?
"set ttyfast
"set timeout timeoutlen=1000 ttimeoutlen=50
" Folding rules?
" Enable folding.
"set foldenable
" Add a fold column.
"set foldcolumn=2
" Recognize {{{ and }}} fold markers.
"set foldmethod=marker
" Default folding level
"set foldlevelstart=99
" Enable syntax highlighting.
syntax enable
" Enable persistent undo.
if(has('win32') == 1)
	try
		set undodir=~\.vim_runtime\undodir
		set undofile
	catch
	endtry
else
	try
		set undodir=~/.vim_runtime/undodir
		set undofile
	catch
	endtry
endif
" Make diff always vertical.
set diffopt+=vertical

" #Commands
" Add command 'SudoWrite' to force writing of the current buffer, overiding permissions.
command! SudoWrite w !sudo tee % > /dev/null
" Add command 'Expand' to source '%s/<search>/<replace>/ge' style macros from ~/.expansions
if( has('win32') == 1 )
	command! Expand so ~\.expansions
else
	command! Expand so ~/.expansions
endif

"From Vim Wiki: adds a :Hexmode command to toggle hex editing.
" ex command for toggling hex mode - define mapping if desired
command! -bar Hexmode call ToggleHex()

" helper function to toggle hex mode
function! ToggleHex()
	" hex mode should be considered a read-only operation
	" save values for modified and read-only for restoration later,
	" and clear the read-only flag for now
	let l:modified=&mod
	let l:oldreadonly=&readonly
	let &readonly=0
	let l:oldmodifiable=&modifiable
	let &modifiable=1
	if !exists("b:editHex") || !b:editHex
		" save old options
		let b:oldft=&ft
		let b:oldbin=&bin
		" set new options
		setlocal binary " make sure it overrides any textwidth, etc.
		silent :e " this will reload the file without trickeries 
							"(DOS line endings will be shown entirely )
		let &ft="xxd"
		" set status
		let b:editHex=1
		" switch to hex editor
		%!xxd
	else
		" restore old options
		let &ft=b:oldft
		if !b:oldbin
			setlocal nobinary
		endif
		" set status
		let b:editHex=0
		" return to normal editing
		%!xxd -r
	endif
	" restore values for modified and read only state
	let &mod=l:modified
	let &readonly=l:oldreadonly
	let &modifiable=l:oldmodifiable
endfunction

" #Universal remaps
" Disable Control+u while in insert mode to prevent accidental content loss.
inoremap <c-u> <esc>
" Allow multiple indentation/deindentation in visual mode.
vnoremap < <gv
vnoremap > >gv
" Makes semi-colon work like a colon.
nnoremap ; :
" Ensures that Control+; still results in a normal semi-colon.
nnoremap <C-;> ;
"Quickly toggle :Hexmode
nnoremap <C-H> :Hexmode<cr>

" #Mappings
if(has('macunix'))
" Opt+; Normal Semicolon Function
nnoremap … ;
" Opt+[ Previous Buffer
nnoremap “ :bp<cr>
" Opt+] Next Buffer
nnoremap ‘ :bn<cr>
" Opt+f First Buffer
nnoremap ƒ :bfirst<cr>
" Opt+l Last Buffer
nnoremap ¬ :blast<cr>
" Opt+\ List Buffers
nnoremap « :ls<cr>
" Opt+, Move to the left window.
nnoremap ≤ <C-W>h
" Opt+. Move to the right window.
nnoremap ≥ <C-W>l
" Opt+/ Split into vertical windows.
nnoremap ÷ <C-W>v
" Opt+m Close current window.
nnoremap µ :close<cr>
" Opt+w Write buffer to file.
nnoremap ∑ :write!<cr>
" Opt+Shift+W Execute 'SudoWrite' command.
nnoremap „ :SudoWrite<cr>
" Opt+r Execute 'Expand' command.
nnoremap ® :Expand<cr>
" Opt+k Move up one window-width-dependent line like a gui text editor.
nnoremap ˚ gk
" Opt+j Move down one window-width-dependent line like a gui text editor.
nnoremap ∆ gj
" Opt+Shift+t Replace the word under the cursor with 'true'; useful for JSON files.
nnoremap ˇ cetrue<esc>
" Opt+Shift+f Replace the word under the cursor with 'false'; useful for JSON files.
nnoremap Ï cefalse<esc>
" Opt+Shift+n Replace the word under the cursor with 'null'; useful for JSON files.
nnoremap ˜ cenull<esc>
elseif( (has("unix") && !has("gui_running")) || (has('win32')) )
"	let s:sh_command = 'ps -o ' . shellescape('command=') . ' -p $(ps -o ' . shellescape('ppid=') . ' -p $$)'
"	echomsg s:sh_command
"	let s:terminal_emulator_output = system( s:sh_command );
"	echomsg s:terminal_emulator_output
" Alt+[ Previous Buffer
nnoremap <M-[> :bp<cr>
" Alt+] Next Buffer
nnoremap <M-]> :bn<cr>
" Alt+f First Buffer
nnoremap <M-f> :bfirst<cr>
" Alt+l Last Buffer
nnoremap <M-l> :blast<cr>
" Alt+p Previous Buffer
nnoremap <M-p> :b#<cr>
" Alt+\ List Buffers
nnoremap <M-\> :ls<cr>
" Alt+, Move to the left window.
nnoremap <M-,> <C-W>h
" Alt+. Move to the right window.
nnoremap <M-.> <C-W>l
" Alt+/ Split into vertical windows.
nnoremap <M-/> <C-W>v
" Alt+m Close current window.
nnoremap <M-m> :close<cr>
" Alt+w Write buffer to file.
nnoremap <M-w> :write!<cr>
" Alt+Shift+W Execute 'SudoWrite' command.
nnoremap <M-W> :SudoWrite<cr>
" Alt+r Execute 'Expand' command.
nnoremap <M-r> :Expand<cr>
" Alt+k Move up one window-width-dependent line like a gui text editor.
nnoremap <M-k> gk
" Alt+j Move down one window-width-dependent line like a gui text editor.
nnoremap <M-j> gj
" Alt+Shift+t Replace the word under the cursor with 'true'; useful for JSON files.
nnoremap <M-T> cetrue<esc>
" Alt+Shift+f Replace the word under the cursor with 'false'; useful for JSON files.
nnoremap <M-F> cefalse<esc>
" Alt+Shift+n Replace the word under the cursor with 'null'; useful for JSON files.
nnoremap <M-N> cenull<esc>
" Alt+O Open netrw in a left-most vetical split
nnoremap <M-O> :Vexplore<cr>
" Ctrl+n cnext
nnoremap <C-n> :cnext<cr>
" Ctrl+p cnext
nnoremap <C-p> :cprev<cr>
"Gnome Terminal
"" Alt+[ Previous Buffer
"nnoremap <esc>[ :bp<cr>
"" Alt+] Next Buffer
"nnoremap <esc>] :bn<cr>
"" Alt+f First Buffer
"nnoremap <esc>f :bfirst<cr>
"" Alt+l Last Buffer
"nnoremap <esc>l :blast<cr>
"" Alt+\ List Buffers
"nnoremap <esc>\ :ls<cr>
"" Alt+, Move to the left window.
"nnoremap <esc>, <C-W>h
"" Alt+. Move to the right window.
"nnoremap <esc>. <C-W>l
"" Alt+/ Split into vertical windows.
"nnoremap <esc>/ <C-W>v
"" Alt+m Close current window.
"nnoremap <esc>m :close<cr>
"" Alt+w Write buffer to file.
"nnoremap <esc>w :write!<cr>
"" Alt+Shift+W Execute 'SudoWrite' command.
"nnoremap <esc>W :SudoWrite<cr>
"" Alt+r Execute 'Expand' command.
"nnoremap <esc>r :Expand<cr>
"" Alt+k Move up one window-width-dependent line like a gui text editor.
"nnoremap <esc>k gk
"" Alt+j Move down one window-width-dependent line like a gui text editor.
"nnoremap <esc>j gj
"" Alt+Shift+t Replace the word under the cursor with 'true'; useful for JSON files.
"nnoremap <esc>T cetrue<esc>
"" Alt+Shift+f Replace the word under the cursor with 'false'; useful for JSON files.
"nnoremap <esc>F cefalse<esc>
"" Alt+Shift+n Replace the word under the cursor with 'null'; useful for JSON files.
"nnoremap <esc>N cenull<esc>
"xterm unicode mode
"" Alt+[ Previous Buffer
"nnoremap Û :bp<cr>
"" Alt+- Previous Buffer
"nnoremap ­ :bp<cr>
"" Alt+] Next Buffer
"nnoremap Ý :bn<cr>
"" Alt+= Next Buffer
"nnoremap ½ :bn<cr>
"" Alt+f First Buffer
"nnoremap æ :bfirst<cr>
"" Alt+l Last Buffer
"nnoremap ì :blast<cr>
"" Alt+\ List Buffers
"nnoremap Ü :ls<cr>
"" Alt+, Move to the left window.
"nnoremap ¬ <C-W>h
"" Alt+. Move to the right window.
"nnoremap ® <C-W>l
"" Alt+/ Split into vertical windows.
"nnoremap ¯ <C-W>v
"" Alt+m Close current window.
"nnoremap í :close<cr>
"" Alt+w Write buffer to file.
"nnoremap ÷ :write!<cr>
"" Alt+Shift+W Execute 'SudoWrite' command.
"nnoremap × :SudoWrite<cr>
"" Alt+r Execute 'Expand' command.
"nnoremap ò :Expand<cr>
"" Alt+k Move up one window-width-dependent line like a gui text editor.
"nnoremap ë gk
"" Alt+j Move down one window-width-dependent line like a gui text editor.
"nnoremap ê gj
"" Alt+Shift+t Replace the word under the cursor with 'true'; useful for JSON files.
"nnoremap Ô cetrue<esc>
"" Alt+Shift+f Replace the word under the cursor with 'false'; useful for JSON files.
"nnoremap Æ cefalse<esc>
"" Alt+Shift+n Replace the word under the cursor with 'null'; useful for JSON files.
"nnoremap Î cenull<esc>
else
"Probably Mac system-Vim
" Opt+[ Previous Buffer
nnoremap “ :bp<cr>
" Opt+] Next Buffer
nnoremap ‘ :bn<cr>
" Opt+f First Buffer
nnoremap ƒ :bfirst<cr>
" Opt+l Last Buffer
nnoremap ¬ :blast<cr>
" Opt+\ List Buffers
nnoremap « :ls<cr>
" Opt+, Move to the left window.
nnoremap ≤ <C-W>h
" Opt+. Move to the right window.
nnoremap ≥ <C-W>l
" Opt+/ Split into vertical windows.
nnoremap ÷ <C-W>v
" Opt+m Close current window.
nnoremap µ :close<cr>
" Opt+w Write buffer to file.
nnoremap ∑ :write!<cr>
" Opt+Shift+W Execute 'SudoWrite' command.
nnoremap „ :SudoWrite<cr>
" Opt+r Execute 'Expand' command.
nnoremap ® :Expand<cr>
" Opt+k Move up one window-width-dependent line like a gui text editor.
nnoremap ˚ gk
" Opt+j Move down one window-width-dependent line like a gui text editor.
nnoremap ∆ gj
" Opt+Shift+t Replace the word under the cursor with 'true'; useful for JSON files.
nnoremap ˇ cetrue<esc>
" Opt+Shift+f Replace the word under the cursor with 'false'; useful for JSON files.
nnoremap Ï cefalse<esc>
" Opt+Shift+n Replace the word under the cursor with 'null'; useful for JSON files.
nnoremap ˜ cenull<esc>
endif
" #Plugins via vim-plug
"if( has('win32') == 1 )
"	call plug#begin( stdpath('data').'\Plugged' )
"else
"	call plug#begin( stdpath('data').'/Plugged' )
"endif
"Plug 'hjson/vim-hjson'
"Plug 'neoclide/coc.nvim', {'branch': 'release'}
"Plug 'cheap-glitch/vim-v'
"Plug 'numToStr/Comment.nvim'
"call plug#end()
"lua require('Comment').setup()
"" My own comment function
"function! CommentUncommented( symbol )
"	"echo execute('echo "hello ' . a:symbol . '"')
"	echo 'CommentUncommented received: ' . a:symbol 
"	execute('substitute/\(' . a:symbol . '\|\(.\)\)/' . a:symbol . '\2/ge');
"endfunction

" coc.nvim config
" Use tab for trigger completion with characters ahead and navigate
" NOTE: There's always complete item selected by default, you may want to enable
" no select by `"suggest.noselect": true` in your configuration file
" NOTE: Use command ':verbose imap <tab>' to make sure tab is not mapped by
" other plugin before putting this into your config
inoremap <silent><expr> <TAB>
			\ coc#pum#visible() ? coc#pum#next(1) :
			\ CheckBackspace() ? "\<Tab>" :
			\ coc#refresh()
inoremap <expr><S-TAB> coc#pum#visible() ? coc#pum#prev(1) : "\<C-h>"

" Make <CR> to accept selected completion item or notify coc.nvim to format
" <C-g>u breaks current undo, please make your own choice
"inoremap <silent><expr> <CR> coc#pum#visible() ? coc#pum#confirm()
"                              \: "\<C-g>u\<CR>\<c-r>=coc#on_enter()\<CR>"

function! CheckBackspace() abort
	let col = col('.') - 1
	return !col || getline('.')[col - 1]  =~# '\s'
endfunction

" Use <c-space> to trigger completion
if has('nvim')
	"inoremap <silent><expr> <c-space> coc#refresh()
else
	"inoremap <silent><expr> <c-@> coc#refresh()
endif

" Use `[g` and `]g` to navigate diagnostics
" Use `:CocDiagnostics` to get all diagnostics of current buffer in location list
"nmap <silent> [g <Plug>(coc-diagnostic-prev)
"nmap <silent> ]g <Plug>(coc-diagnostic-next)

" GoTo code navigation
"nmap <silent> gd <Plug>(coc-definition)
"nmap <silent> gy <Plug>(coc-type-definition)
"nmap <silent> gi <Plug>(coc-implementation)
"nmap <silent> gr <Plug>(coc-references)

" Use K to show documentation in preview window
"nnoremap <silent> K :call ShowDocumentation()<CR>

function! ShowDocumentation()
	if CocAction('hasProvider', 'hover')
		call CocActionAsync('doHover')
	else
		call feedkeys('K', 'in')
	endif
endfunction

" Highlight the symbol and its references when holding the cursor
"autocmd CursorHold * silent call CocActionAsync('highlight')

" Symbol renaming
"nmap <leader>rn <Plug>(coc-rename)

" Formatting selected code
"xmap <leader>f  <Plug>(coc-format-selected)
"nmap <leader>f  <Plug>(coc-format-selected)

"augroup mygroup
"  autocmd!
"  " Setup formatexpr specified filetype(s)
"  autocmd FileType typescript,json setl formatexpr=CocAction('formatSelected')
"  " Update signature help on jump placeholder
"  autocmd User CocJumpPlaceholder call CocActionAsync('showSignatureHelp')
"augroup end

" Applying code actions to the selected code block
" Example: `<leader>aap` for current paragraph
"xmap <leader>a  <Plug>(coc-codeaction-selected)
"nmap <leader>a  <Plug>(coc-codeaction-selected)

" Remap keys for applying code actions at the cursor position
"nmap <leader>ac  <Plug>(coc-codeaction-cursor)
" Remap keys for apply code actions affect whole buffer
"nmap <leader>as  <Plug>(coc-codeaction-source)
" Apply the most preferred quickfix action to fix diagnostic on the current line
"nmap <leader>qf  <Plug>(coc-fix-current)

" Remap keys for applying refactor code actions
"nmap <silent> <leader>re <Plug>(coc-codeaction-refactor)
"xmap <silent> <leader>r  <Plug>(coc-codeaction-refactor-selected)
"nmap <silent> <leader>r  <Plug>(coc-codeaction-refactor-selected)

" Run the Code Lens action on the current line
"nmap <leader>cl  <Plug>(coc-codelens-action)

" Map function and class text objects
" NOTE: Requires 'textDocument.documentSymbol' support from the language server
"xmap if <Plug>(coc-funcobj-i)
"omap if <Plug>(coc-funcobj-i)
"xmap af <Plug>(coc-funcobj-a)
"omap af <Plug>(coc-funcobj-a)
"xmap ic <Plug>(coc-classobj-i)
"omap ic <Plug>(coc-classobj-i)
"xmap ac <Plug>(coc-classobj-a)
"omap ac <Plug>(coc-classobj-a)

" Remap <C-f> and <C-b> to scroll float windows/popups
"if has('nvim-0.4.0') || has('patch-8.2.0750')
"  nnoremap <silent><nowait><expr> <C-f> coc#float#has_scroll() ? coc#float#scroll(1) : "\<C-f>"
"  nnoremap <silent><nowait><expr> <C-b> coc#float#has_scroll() ? coc#float#scroll(0) : "\<C-b>"
"  inoremap <silent><nowait><expr> <C-f> coc#float#has_scroll() ? "\<c-r>=coc#float#scroll(1)\<cr>" : "\<Right>"
"  inoremap <silent><nowait><expr> <C-b> coc#float#has_scroll() ? "\<c-r>=coc#float#scroll(0)\<cr>" : "\<Left>"
"  vnoremap <silent><nowait><expr> <C-f> coc#float#has_scroll() ? coc#float#scroll(1) : "\<C-f>"
"  vnoremap <silent><nowait><expr> <C-b> coc#float#has_scroll() ? coc#float#scroll(0) : "\<C-b>"
"endif

" Use CTRL-S for selections ranges
" Requires 'textDocument/selectionRange' support of language server
"nmap <silent> <C-s> <Plug>(coc-range-select)
"xmap <silent> <C-s> <Plug>(coc-range-select)

" Add `:Format` command to format current buffer
"command! -nargs=0 Format :call CocActionAsync('format')

" Add `:Fold` command to fold current buffer
"command! -nargs=? Fold :call     CocAction('fold', <f-args>)

" Add `:OR` command for organize imports of the current buffer
"command! -nargs=0 OR   :call     CocActionAsync('runCommand', 'editor.action.organizeImport')

" Add (Neo)Vim's native statusline support
" NOTE: Please see `:h coc-status` for integrations with external plugins that
" provide custom statusline: lightline.vim, vim-airline
"set statusline^=%{coc#status()}%{get(b:,'coc_current_function','')}

" Mappings for CoCList
" Show all diagnostics
"nnoremap <silent><nowait> <space>a  :<C-u>CocList diagnostics<cr>
" Manage extensions
"nnoremap <silent><nowait> <space>e  :<C-u>CocList extensions<cr>
" Show commands
"nnoremap <silent><nowait> <space>c  :<C-u>CocList commands<cr>
" Find symbol of current document
"nnoremap <silent><nowait> <space>o  :<C-u>CocList outline<cr>
" Search workspace symbols
"nnoremap <silent><nowait> <space>s  :<C-u>CocList -I symbols<cr>
" Do default action for next item
"nnoremap <silent><nowait> <space>j  :<C-u>CocNext<CR>
" Do default action for previous item
"nnoremap <silent><nowait> <space>k  :<C-u>CocPrev<CR>
" Resume latest coc list
"nnoremap <silent><nowait> <space>p  :<C-u>CocListResume<CR>
" #Helpful syntax notes
" <nop> No operation
" Use :scriptnames to see all scripts that have been sourced in the order they were sourced
" Control+l forces redrawing of the screen.

:let g:coc_float_disable = 1
:highlight Pmenu ctermbg=NONE guibg=NONE
:highlight PmenuSel ctermbg=black guibg=black

:set completeopt=menuone,menu

