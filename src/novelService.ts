import { supabase } from './supabase';

export async function getNovels() {
const { data, error } = await supabase
.from('novel_projects')
.select('*')
.order('created_at', { ascending: false });

if (error) {
throw error;
}

return data;
}

export async function createNovel(title: string, description = '') {
const { data, error } = await supabase
.from('novel_projects')
.insert([
{
title,
description,
status: 'active'
}
])
.select()
.single();

if (error) {
throw error;
}

return data;
}
