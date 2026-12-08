<?php
if (!defined('__XE__')) exit();

/**
 * @file tag_preset.addon.php
 * @brief 글쓰기 화면의 태그 입력칸에 자주 쓰는 태그 목록을 열어주는 애드온
 */

$act = (string)\Context::get('act');

if (\Context::getResponseMethod() === 'HTML' && ($act === '' || stripos($act, 'write') !== false)) {
  $tagList = array_values(array_unique(array_filter(array_map('trim', preg_split('/[,\r\n]+/', (string)($addon_info->tag_preset ?? ''))))));

  if ($tagList && $called_position === 'after_module_proc') {
    \Context::addCssFile('./addons/tag_preset/tag_preset.css');
    \Context::loadFile(['./addons/tag_preset/tag_preset.js', 'body', '', null], true);
  }

  if ($tagList && $called_position === 'before_display_content') {
    $json = json_encode($tagList, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT);
    $script = '<script>window.tagPresetList=' . $json . ';</script>';
    $pos = strripos($output, '</body>');
    $output = ($pos !== false) ? substr_replace($output, $script, $pos, 0) : $output . $script;
  }
}
