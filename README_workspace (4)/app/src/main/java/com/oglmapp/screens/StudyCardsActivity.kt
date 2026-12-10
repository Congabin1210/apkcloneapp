package com.oglmapp.screens

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import android.widget.Button
import android.widget.TextView
import com.oglmapp.R

class StudyCardsActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_study_cards)

        val questionText = findViewById<TextView>(R.id.question_text)
        val answerText = findViewById<TextView>(R.id.answer_text)
        val flipButton = findViewById<Button>(R.id.flip_button)
        val nextButton = findViewById<Button>(R.id.next_button)
        
        // Sample flashcard data
        val questions = arrayOf(
            "React là gì?",
            "Hàm useState trong React dùng để làm gì?",
            "CSS Flexbox là gì?"
        )
        
        val answers = arrayOf(
            "React là một thư viện JavaScript dùng để xây dựng giao diện người dùng",
            "Dùng để quản lý trạng thái trong các component functional",
            "Là một cơ chế định dạng linh hoạt giúp căn chỉnh và phân bố không gian cho các phần tử"
        )
        
        var currentCardIndex = 0
        var isFlipped = false
        
        questionText.text = questions[currentCardIndex]
        answerText.text = answers[currentCardIndex]
        answerText.visibility = android.view.View.GONE
        
        flipButton.setOnClickListener {
            isFlipped = !isFlipped
            if (isFlipped) {
                answerText.visibility = android.view.View.VISIBLE
            } else {
                answerText.visibility = android.view.View.GONE
            }
        }
        
        nextButton.setOnClickListener {
            currentCardIndex = (currentCardIndex + 1) % questions.size
            questionText.text = questions[currentCardIndex]
            answerText.text = answers[currentCardIndex]
            answerText.visibility = android.view.View.GONE
            isFlipped = false
        }
    }
}