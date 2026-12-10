package com.oglmapp.screens

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import android.widget.TextView
import com.oglmapp.R

class ProgressActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_progress)

        // Setup progress statistics
        val totalCards = findViewById<TextView>(R.id.total_cards)
        val masteredCards = findViewById<TextView>(R.id.mastered_cards)
        val learningCards = findViewById<TextView>(R.id.learning_cards)
        val streak = findViewById<TextView>(R.id.streak)
        
        // Set sample data
        totalCards.text = "Tổng flashcard: 124"
        masteredCards.text = "Đã nắm vững: 89"
        learningCards.text = "Đang học: 35"
        streak.text = "Chuỗi học tập: 7 ngày"
    }
}