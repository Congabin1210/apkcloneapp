package com.oglmapp.models

data class Note(
    val id: Int,
    val title: String,
    val content: String,
    val category: String,
    val createdAt: String,
    val updatedAt: String
)