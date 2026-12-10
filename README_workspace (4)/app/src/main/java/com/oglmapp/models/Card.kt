package com.oglmapp.models

data class Card(
    val id: Int,
    val question: String,
    val answer: String,
    val category: String,
    val difficulty: String,
    val lastStudied: String
)