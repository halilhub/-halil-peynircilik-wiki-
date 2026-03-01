<?php
header('Content-Type: application/json');

$info = [];

// 1. Check if the images directory exists
$imagesDir = '../images';
$profilesDir = '../images/profiles';
$cheesesDir = '../images/cheeses';

$info['directories'] = [
    'images_exists' => is_dir($imagesDir),
    'images_writable' => is_writable($imagesDir),
    'profiles_exists' => is_dir($profilesDir),
    'profiles_writable' => is_writable($profilesDir),
    'cheeses_exists' => is_dir($cheesesDir),
    'cheeses_writable' => is_writable($cheesesDir),
];

// 2. Check PHP Upload Limits
$info['upload_settings'] = [
    'file_uploads' => ini_get('file_uploads'),
    'upload_max_filesize' => ini_get('upload_max_filesize'),
    'post_max_size' => ini_get('post_max_size'),
    'sys_temp_dir' => sys_get_temp_dir(),
    'temp_dir_writable' => is_writable(sys_get_temp_dir())
];

echo json_encode($info, JSON_PRETTY_PRINT);
